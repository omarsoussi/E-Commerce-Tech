"use client";

import { useMemo } from "react";

import { formatPriceTND } from "@/lib/format";
import { catalogFixture } from "@/server/infrastructure/fixtures/catalog-fixture";
import { useCompareStore } from "@/stores/compare-store";

export default function ComparePage() {
  const slugs = useCompareStore((state) => state.slugs);
  const products = useMemo(
    () => catalogFixture.filter((product) => slugs.includes(product.slug)),
    [slugs],
  );

  return (
    <div className="space-y-6">
      <div className="rounded-[2.5rem] border border-white/10 bg-white/5 p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#a3e635]">Compare</p>
        <h1 className="mt-3 text-4xl font-semibold text-white">Side-by-side product comparison</h1>
      </div>
      {products.length === 0 ? (
        <p className="rounded-[1.75rem] border border-dashed border-white/10 bg-[#101016] p-8 text-sm text-white/55">
          Add up to four products from the catalog to compare specifications here.
        </p>
      ) : (
        <div className="overflow-hidden rounded-[2.5rem] border border-white/10">
          <table className="min-w-full divide-y divide-white/10 text-left text-sm text-white/70">
            <thead className="bg-white/5 text-white">
              <tr>
                <th className="px-6 py-4">Product</th>
                {products.map((product) => (
                  <th key={product.slug} className="px-6 py-4">{product.name}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/6 bg-[#101016]">
              <tr>
                <td className="px-6 py-4 font-medium text-white">Price</td>
                {products.map((product) => (
                  <td key={product.slug} className="px-6 py-4">{formatPriceTND(product.priceTND)}</td>
                ))}
              </tr>
              <tr>
                <td className="px-6 py-4 font-medium text-white">Rating</td>
                {products.map((product) => (
                  <td key={product.slug} className="px-6 py-4">{product.rating}/5</td>
                ))}
              </tr>
              <tr>
                <td className="px-6 py-4 font-medium text-white">Top spec</td>
                {products.map((product) => (
                  <td key={product.slug} className="px-6 py-4">{product.specs[0]?.value ?? "N/A"}</td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
