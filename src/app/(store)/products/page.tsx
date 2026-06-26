import { CatalogBrowser } from "@/components/catalog/catalog-browser";
import { getCatalog, getHomeSnapshot } from "@/server/presentation/controllers/catalog-controller";

export default async function ProductsPage() {
  const [products, snapshot] = await Promise.all([
    getCatalog(),
    getHomeSnapshot(),
  ]);

  return (
    <div className="space-y-8">
      <div className="rounded-[2.5rem] border border-white/10 bg-white/5 p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#a3e635]">Product catalog</p>
        <h1 className="mt-3 text-4xl font-semibold text-white">Browse Tunisian-ready tech essentials</h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-white/65">
          The catalog is wired for API sync, Prisma persistence, filtering,
          wishlist, compare, and COD-aware checkout.
        </p>
      </div>
      <CatalogBrowser initialProducts={products} categories={snapshot.categories} />
    </div>
  );
}
