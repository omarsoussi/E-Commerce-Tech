import type { CatalogFilters, CatalogRepository } from "@/server/domain/repositories/catalog-repository";
import type { ProductEntity } from "@/server/domain/entities/product";
import { catalogFixture } from "@/server/infrastructure/fixtures/catalog-fixture";

function applyFilters(products: ProductEntity[], filters?: CatalogFilters) {
  return products.filter((product) => {
    if (filters?.featured && !product.isFeatured) return false;
    if (filters?.category && product.category !== filters.category) return false;
    if (filters?.brand && product.brand.toLowerCase() !== filters.brand.toLowerCase()) return false;
    if (filters?.q) {
      const q = filters.q.toLowerCase();
      const haystack = [product.name, product.summary, product.description, product.brand, product.category]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }

    return true;
  });
}

export class StaticCatalogRepository implements CatalogRepository {
  async getProducts(filters?: CatalogFilters) {
    return applyFilters(catalogFixture, filters);
  }

  async getProductBySlug(slug: string) {
    return catalogFixture.find((product) => product.slug === slug) ?? null;
  }

  async getFeaturedProducts(limit = 6) {
    return catalogFixture.filter((product) => product.isFeatured).slice(0, limit);
  }

  async getBrands() {
    return [...new Set(catalogFixture.map((product) => product.brand))].sort();
  }

  async getCategories() {
    return [...new Set(catalogFixture.map((product) => product.category))].sort();
  }
}
