"use client";

import { Heart, Scale, ShoppingBag } from "lucide-react";
import { toast } from "sonner";

import type { ProductEntity } from "@/server/domain/entities/product";
import { useCartStore } from "@/stores/cart-store";
import { useCompareStore } from "@/stores/compare-store";
import { useWishlistStore } from "@/stores/wishlist-store";

export function ProductDetailActions({ product }: { product: ProductEntity }) {
  const addItem = useCartStore((state) => state.addItem);
  const toggleWishlist = useWishlistStore((state) => state.toggle);
  const toggleCompare = useCompareStore((state) => state.toggle);

  return (
    <div className="flex flex-wrap gap-3">
      <button
        onClick={() => {
          addItem({
            id: product.id,
            slug: product.slug,
            image: product.image,
            name: product.name,
            priceTND: product.priceTND,
          });
          toast.success("Added to cart");
        }}
        className="inline-flex items-center gap-3 rounded-full bg-[#a3e635] px-6 py-3 font-semibold text-[#0f0f11]"
      >
        <ShoppingBag className="size-4" />
        Add to cart
      </button>
      <button
        onClick={() => {
          toggleWishlist(product.slug);
          toast.success("Wishlist updated");
        }}
        className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-white/80"
      >
        <Heart className="size-4" />
        Wishlist
      </button>
      <button
        onClick={() => {
          toggleCompare(product.slug);
          toast.success("Compare updated");
        }}
        className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-white/80"
      >
        <Scale className="size-4" />
        Compare
      </button>
    </div>
  );
}
