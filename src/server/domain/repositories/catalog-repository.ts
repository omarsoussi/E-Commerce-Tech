import type { ProductEntity } from "@/server/domain/entities/product";

export type CatalogFilters = {
  category?: string;
  brand?: string;
  q?: string;
  featured?: boolean;
};

export interface CatalogRepository {
  getProducts(filters?: CatalogFilters): Promise<ProductEntity[]>;
  getProductBySlug(slug: string): Promise<ProductEntity | null>;
  getFeaturedProducts(limit?: number): Promise<ProductEntity[]>;
  getBrands(): Promise<string[]>;
  getCategories(): Promise<string[]>;
}
