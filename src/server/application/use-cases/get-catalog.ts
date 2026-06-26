import type { CatalogFilters, CatalogRepository } from "@/server/domain/repositories/catalog-repository";

export class GetCatalogUseCase {
  constructor(private readonly catalogRepository: CatalogRepository) {}

  async execute(filters?: CatalogFilters) {
    return this.catalogRepository.getProducts(filters);
  }

  async getHomeSnapshot() {
    const [featured, brands, categories] = await Promise.all([
      this.catalogRepository.getFeaturedProducts(6),
      this.catalogRepository.getBrands(),
      this.catalogRepository.getCategories(),
    ]);

    return {
      featured,
      brands,
      categories,
    };
  }

  async getProduct(slug: string) {
    return this.catalogRepository.getProductBySlug(slug);
  }
}
