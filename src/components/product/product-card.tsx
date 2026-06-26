"use client";

import Image from "next/image";
import Link from "next/link";
import { Scale, ShoppingBag, Star, Zap } from "lucide-react";
import { toast } from "sonner";

import { formatPriceTND, ratingLabel } from "@/lib/format";
import type { ProductEntity } from "@/server/domain/entities/product";
import { useCartStore } from "@/stores/cart-store";
import { useCompareStore } from "@/stores/compare-store";
import { useWishlistStore } from "@/stores/wishlist-store";

export function ProductCard({ product }: { product: ProductEntity }) {
  const addItem = useCartStore((state) => state.addItem);
  const toggleWishlist = useWishlistStore((state) => state.toggle);
  const wishlistSlugs = useWishlistStore((state) => state.slugs);
  const toggleCompare = useCompareStore((state) => state.toggle);
  const compareSlugs = useCompareStore((state) => state.slugs);

  const inWishlist = wishlistSlugs.includes(product.slug);
  const inCompare = compareSlugs.includes(product.slug);

  return (
    <article className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/5">
      <div className="relative overflow-hidden rounded-[2rem] bg-[#f4f1ff] p-6">
        <div className="absolute left-5 top-5 rounded-full bg-[#7c3aed] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-white">
          {product.badge ?? product.category}
        </div>
        <Image
          src={product.image}
          alt={product.name}
          width={520}
          height={520}
          className="mx-auto h-60 w-full object-contain transition duration-500 group-hover:scale-105"
        />
      </div>

      <div className="space-y-4 p-5">
        <div className="flex items-center justify-between text-xs uppercase tracking-[0.25em] text-white/45">
          <span>{product.brand}</span>
          <span className="flex items-center gap-1 text-[#a3e635]">
            <Star className="size-3 fill-current" />
            {ratingLabel(product.rating)}
          </span>
        </div>

        <div>
          <Link href={`/products/${product.slug}`} className="text-lg font-semibold text-white transition hover:text-[#c4b5fd]">
            {product.name}
          </Link>
          <p className="mt-2 text-sm leading-6 text-white/65">{product.summary}</p>
        </div>

        <div className="flex items-end justify-between">
          <div>
            <p className="text-2xl font-semibold text-white">{formatPriceTND(product.priceTND)}</p>
            {product.comparePriceTND ? (
              <p className="text-sm text-white/40 line-through">{formatPriceTND(product.comparePriceTND)}</p>
            ) : null}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                toggleCompare(product.slug);
                toast.success(inCompare ? "Removed from compare" : "Added to compare");
              }}
              className="rounded-full border border-white/10 bg-white/5 p-3 text-white/70 transition hover:text-white"
            >
              <Scale className="size-4" />
            </button>
            <button
              onClick={() => {
                toggleWishlist(product.slug);
                toast.success(inWishlist ? "Removed from wishlist" : "Saved to wishlist");
              }}
              className="rounded-full border border-white/10 bg-white/5 p-3 text-white/70 transition hover:text-white"
            >
              <Zap className="size-4" />
            </button>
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
              className="rounded-full bg-[#a3e635] p-3 text-[#0f0f11] transition hover:scale-105"
            >
              <ShoppingBag className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
