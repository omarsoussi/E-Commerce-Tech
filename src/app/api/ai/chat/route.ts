import { GoogleGenerativeAI } from "@google/generative-ai";

import { env } from "@/lib/env";
import { getCatalog } from "@/server/presentation/controllers/catalog-controller";

function streamFromText(text: string) {
  return new ReadableStream({
    start(controller) {
      const encoder = new TextEncoder();
      text.split(" ").forEach((chunk, index) => {
        setTimeout(() => {
          controller.enqueue(encoder.encode(`${chunk} `));
          if (index === text.split(" ").length - 1) controller.close();
        }, index * 15);
      });
    },
  });
}

export async function POST(request: Request) {
  const body = (await request.json()) as {
    message: string;
    history?: Array<{ role: "user" | "assistant"; text: string }>;
  };

  const products = await getCatalog({ featured: true });
  const compactCatalog = products.slice(0, 6).map((product) => ({
    name: product.name,
    category: product.category,
    price: product.priceTND,
    specs: product.specs.slice(0, 3),
  }));

  if (!env.GEMINI_API_KEY) {
    const fallback = `NEXORA AI is running in local fallback mode. Based on our featured catalog, I recommend checking ${products[0]?.name ?? "our premium laptops"} if you want a balanced flagship pick. Ask for a budget, category, or checkout help and I will keep guiding you.`;
    return new Response(streamFromText(fallback), {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  const genAI = new GoogleGenerativeAI(env.GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({
    model: "gemini-2.0-flash",
    systemInstruction: `
You are NEXORA AI Concierge, a multilingual e-commerce assistant for Tunisia.
Support Arabic, French, and English naturally.
Use the catalog snapshot below:
${JSON.stringify(compactCatalog, null, 2)}
Respect cash on delivery fee of 7 DT and free shipping threshold of 200 DT.
Keep answers concise, useful, and commercially trustworthy.
    `.trim(),
  });

  const prompt = [
    ...(body.history ?? []).map((entry) => `${entry.role.toUpperCase()}: ${entry.text}`),
    `USER: ${body.message}`,
  ].join("\n");

  try {
    const result = await model.generateContentStream(prompt);
    const encoder = new TextEncoder();

    const stream = new ReadableStream({
      async start(controller) {
        for await (const chunk of result.stream) {
          controller.enqueue(encoder.encode(chunk.text()));
        }
        controller.close();
      },
    });

    return new Response(stream, {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  } catch {
    const fallback = `NEXORA AI switched to fallback mode for this request. A strong option for your question is ${products[0]?.name ?? "our featured catalog"} because it stays within premium-value territory while keeping COD and Tunisia-wide fulfillment available.`;
    return new Response(streamFromText(fallback), {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }
}
