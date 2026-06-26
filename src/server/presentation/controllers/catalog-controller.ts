import { Prisma } from "@prisma/client";

import { GetCatalogUseCase } from "@/server/application/use-cases/get-catalog";
import { PrismaCatalogRepository } from "@/server/infrastructure/repositories/prisma-catalog-repository";
import { StaticCatalogRepository } from "@/server/infrastructure/repositories/static-catalog-repository";

function repository() {
  return new PrismaCatalogRepository();
}

function fallbackRepository() {
  return new StaticCatalogRepository();
}

export async function getCatalog(filters?: {
  category?: string;
  brand?: string;
  q?: string;
  featured?: boolean;
}) {
  try {
    return await new GetCatalogUseCase(repository()).execute(filters);
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError || error instanceof Prisma.PrismaClientInitializationError) {
      return new GetCatalogUseCase(fallbackRepository()).execute(filters);
    }

    return new GetCatalogUseCase(fallbackRepository()).execute(filters);
  }
}

export async function getHomeSnapshot() {
  try {
    return await new GetCatalogUseCase(repository()).getHomeSnapshot();
  } catch {
    return new GetCatalogUseCase(fallbackRepository()).getHomeSnapshot();
  }
}

export async function getProductBySlug(slug: string) {
  try {
    return await new GetCatalogUseCase(repository()).getProduct(slug);
  } catch {
    return new GetCatalogUseCase(fallbackRepository()).getProduct(slug);
  }
}
