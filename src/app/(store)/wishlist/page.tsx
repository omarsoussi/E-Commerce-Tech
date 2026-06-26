"use client";

import { useMemo } from "react";

import { ProductCard } from "@/components/product/product-card";
import { catalogFixture } from "@/server/infrastructure/fixtures/catalog-fixture";
import { useWishlistStore } from "@/stores/wishlist-store";

export default function WishlistPage() {
  const slugs = useWishlistStore((state) => state.slugs);
  const products = useMemo(
    () => catalogFixture.filter((product) => slugs.includes(product.slug)),
    [slugs],
  );

  return (
    <div className="space-y-6">
      <div className="rounded-[2.5rem] border border-white/10 bg-white/5 p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#a3e635]">Wishlist</p>
        <h1 className="mt-3 text-4xl font-semibold text-white">Saved products and price-drop targets</h1>
      </div>
      {products.length === 0 ? (
        <p className="rounded-[1.75rem] border border-dashed border-white/10 bg-[#101016] p-8 text-sm text-white/55">
          Save a few products from the catalog to test wishlist persistence and quick moves to cart.
        </p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
