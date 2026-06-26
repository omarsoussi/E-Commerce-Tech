import { NextResponse } from "next/server";

import { getProductBySlug } from "@/server/presentation/controllers/catalog-controller";

export async function GET(
  _request: Request,
  { params }: { params: { slug: string } },
) {
  const product = await getProductBySlug(params.slug);

  if (!product) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json({ product });
}
