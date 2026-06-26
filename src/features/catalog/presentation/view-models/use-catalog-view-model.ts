"use client";

import { useQuery } from "@tanstack/react-query";

import type { ProductEntity } from "@/server/domain/entities/product";

type CatalogResponse = {
  products: ProductEntity[];
};

export function useCatalogViewModel(search: string, category: string) {
  return useQuery({
    queryKey: ["catalog", search, category],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (search) params.set("q", search);
      if (category && category !== "all") params.set("category", category);

      const response = await fetch(`/api/products?${params.toString()}`);
      if (!response.ok) {
        throw new Error("Failed to load products");
      }

      return (await response.json()) as CatalogResponse;
    },
  });
}
