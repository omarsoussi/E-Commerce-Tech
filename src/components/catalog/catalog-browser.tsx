"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";

import { ProductCard } from "@/components/product/product-card";
import { useCatalogViewModel } from "@/features/catalog/presentation/view-models/use-catalog-view-model";
import type { ProductEntity } from "@/server/domain/entities/product";

export function CatalogBrowser({
  initialProducts,
  categories,
}: {
  initialProducts: ProductEntity[];
  categories: string[];
}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const query = useCatalogViewModel(search, category);

  const products = useMemo(
    () => query.data?.products ?? initialProducts,
    [initialProducts, query.data?.products],
  );

  return (
    <div className="space-y-8">
      <div className="grid gap-4 rounded-[2rem] border border-white/10 bg-white/5 p-5 lg:grid-cols-[1fr_auto]">
        <div className="flex items-center gap-3 rounded-full border border-white/10 bg-[#0f0f11] px-4">
          <Search className="size-4 text-white/45" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search laptops, smartphones, monitors..."
            className="h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-white/35"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {["all", ...categories].map((entry) => (
            <button
              key={entry}
              onClick={() => setCategory(entry)}
              className={`rounded-full px-4 py-2 text-sm capitalize transition ${
                category === entry
                  ? "bg-[#a3e635] text-[#0f0f11]"
                  : "border border-white/10 bg-white/5 text-white/70"
              }`}
            >
              {entry.replace(/-/g, " ")}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
