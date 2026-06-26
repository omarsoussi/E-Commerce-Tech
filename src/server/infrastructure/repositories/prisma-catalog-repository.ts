import { Prisma } from "@prisma/client";

import type { CatalogFilters, CatalogRepository } from "@/server/domain/repositories/catalog-repository";
import type { ProductEntity } from "@/server/domain/entities/product";
import { prisma } from "@/lib/db";

const includeProduct = {
  brand: true,
  category: true,
  images: {
    orderBy: { sortOrder: "asc" as const },
  },
  specs: true,
  variants: true,
  reviews: {
    include: {
      user: true,
    },
  },
};

type PrismaProduct = Prisma.ProductGetPayload<{
  include: typeof includeProduct;
}>;

function toEntity(product: PrismaProduct): ProductEntity {
  return {
    id: product.id,
    slug: product.slug,
    sku: product.sku,
    name: product.name,
    category: product.category.name,
    brand: product.brand.name,
    summary: product.summary,
    description: product.description,
    priceTND: product.priceTND,
    comparePriceTND: product.comparePriceTND ?? undefined,
    rating: product.rating,
    reviewCount: product.reviewCount,
    stock: product.stock,
    isFeatured: product.isFeatured,
    isOnSale: product.isOnSale,
    badge: product.badge ?? undefined,
    image: product.cloudinaryUrl ?? product.image,
    gallery: product.images.length
      ? product.images.map((image) => image.url)
      : [product.cloudinaryUrl ?? product.image],
    featureBullets: product.featureBullets,
    specs: product.specs.map((spec) => ({
      group: spec.specGroup,
      key: spec.specKey,
      value: spec.specValue,
    })),
    variants: product.variants.map((variant) => ({
      id: variant.id,
      label: variant.label,
      color: variant.color ?? undefined,
      storage: variant.storage ?? undefined,
      ram: variant.ram ?? undefined,
      priceTND: variant.priceTND,
      stock: variant.stock,
    })),
    reviews: product.reviews.map((review) => ({
      id: review.id,
      author: review.user.name ?? "NEXORA customer",
      rating: review.rating,
      title: review.title,
      body: review.body,
      verifiedPurchase: review.verifiedPurchase,
    })),
    qa:
      (product.qaContent as Array<{ question: string; answer: string }> | null | undefined) ?? [],
    sourceUrl: product.sourceUrl ?? undefined,
    cloudinaryUrl: product.cloudinaryUrl ?? undefined,
    priceHistory: product.priceHistory,
  };
}

export class PrismaCatalogRepository implements CatalogRepository {
  async getProducts(filters?: CatalogFilters) {
    const products = await prisma.product.findMany({
      where: {
        ...(filters?.featured ? { isFeatured: true } : {}),
        ...(filters?.category
          ? { category: { slug: filters.category } }
          : {}),
        ...(filters?.brand
          ? { brand: { slug: filters.brand.toLowerCase() } }
          : {}),
        ...(filters?.q
          ? {
              OR: [
                { name: { contains: filters.q, mode: "insensitive" } },
                { summary: { contains: filters.q, mode: "insensitive" } },
                { description: { contains: filters.q, mode: "insensitive" } },
              ],
            }
          : {}),
      },
      include: includeProduct,
      orderBy: [{ isFeatured: "desc" }, { rating: "desc" }],
    });

    return products.map(toEntity);
  }

  async getProductBySlug(slug: string) {
    const product = await prisma.product.findUnique({
      where: { slug },
      include: includeProduct,
    });

    return product ? toEntity(product) : null;
  }

  async getFeaturedProducts(limit = 6) {
    const products = await prisma.product.findMany({
      where: { isFeatured: true },
      include: includeProduct,
      orderBy: [{ rating: "desc" }],
      take: limit,
    });

    return products.map(toEntity);
  }

  async getBrands() {
    const brands = await prisma.brand.findMany({
      orderBy: { name: "asc" },
      select: { name: true },
    });

    return brands.map((brand) => brand.name);
  }

  async getCategories() {
    const categories = await prisma.category.findMany({
      orderBy: { name: "asc" },
      select: { slug: true },
    });

    return categories.map((category) => category.slug);
  }
}
