import { NextResponse } from "next/server";

import { getCatalog } from "@/server/presentation/controllers/catalog-controller";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const products = await getCatalog({
    category: searchParams.get("category") ?? undefined,
    brand: searchParams.get("brand") ?? undefined,
    q: searchParams.get("q") ?? undefined,
  });

  return NextResponse.json({ products });
}
