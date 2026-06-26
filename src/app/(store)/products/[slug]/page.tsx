import Image from "next/image";
import { notFound } from "next/navigation";

import { ProductCard } from "@/components/product/product-card";
import { ProductDetailActions } from "@/components/product/product-detail-actions";
import { formatPriceTND, ratingLabel } from "@/lib/format";
import { getCatalog, getProductBySlug } from "@/server/presentation/controllers/catalog-controller";

export default async function ProductDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const [product, related] = await Promise.all([
    getProductBySlug(params.slug),
    getCatalog(),
  ]);

  if (!product) notFound();

  return (
    <div className="space-y-10">
      <section className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
        <div className="space-y-4">
          <div className="rounded-[2.5rem] bg-[#f5f3ff] p-8">
            <Image src={product.image} alt={product.name} width={960} height={960} className="mx-auto h-[420px] w-full object-contain" />
          </div>
          <div className="grid grid-cols-3 gap-4">
            {product.gallery.slice(0, 3).map((image, index) => (
              <div key={`${image}-${index}`} className="rounded-[1.5rem] bg-[#f5f3ff] p-4">
                <Image src={image} alt={`${product.name} ${index + 1}`} width={320} height={220} className="h-28 w-full object-contain" />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6 rounded-[2.5rem] border border-white/10 bg-white/5 p-8">
          <div className="flex flex-wrap items-center gap-3 text-sm uppercase tracking-[0.25em] text-white/50">
            <span>{product.brand}</span>
            <span>{product.category}</span>
            <span className="rounded-full bg-[#7c3aed]/25 px-3 py-1 text-[#c4b5fd]">{product.badge}</span>
          </div>
          <div>
            <h1 className="text-4xl font-semibold text-white">{product.name}</h1>
            <p className="mt-4 text-base leading-8 text-white/65">{product.description}</p>
          </div>
          <div className="flex items-center gap-4">
            <p className="text-3xl font-semibold text-white">{formatPriceTND(product.priceTND)}</p>
            {product.comparePriceTND ? (
              <p className="text-lg text-white/40 line-through">{formatPriceTND(product.comparePriceTND)}</p>
            ) : null}
            <p className="rounded-full bg-[#a3e635] px-3 py-1 text-xs font-semibold text-[#0f0f11]">
              {ratingLabel(product.rating)} / 5
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {product.variants.map((variant) => (
              <div key={variant.id} className="rounded-[1.5rem] border border-white/10 bg-[#101016] p-4">
                <p className="text-sm font-semibold text-white">{variant.label}</p>
                <p className="mt-1 text-xs text-white/55">
                  {[variant.color, variant.ram, variant.storage].filter(Boolean).join(" · ") || "Default configuration"}
                </p>
                <p className="mt-3 text-sm text-[#a3e635]">{formatPriceTND(variant.priceTND)}</p>
              </div>
            ))}
          </div>
          <div className="grid gap-4 rounded-[1.75rem] border border-white/10 bg-[#101016] p-5 md:grid-cols-2">
            {product.featureBullets.map((feature) => (
              <p key={feature} className="text-sm text-white/70">{feature}</p>
            ))}
          </div>
          <ProductDetailActions product={product} />
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[2.5rem] border border-white/10 bg-white/5 p-8">
          <h2 className="text-2xl font-semibold text-white">Specifications</h2>
          <div className="mt-6 space-y-4">
            {product.specs.map((spec) => (
              <div key={`${spec.group}-${spec.key}`} className="flex items-center justify-between border-b border-white/6 pb-4 text-sm">
                <div>
                  <p className="text-white">{spec.key}</p>
                  <p className="text-white/45">{spec.group}</p>
                </div>
                <p className="text-white/70">{spec.value}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[2.5rem] border border-white/10 bg-white/5 p-8">
          <h2 className="text-2xl font-semibold text-white">Verified reviews</h2>
          <div className="mt-6 space-y-5">
            {product.reviews.map((review) => (
              <div key={review.id} className="rounded-[1.5rem] border border-white/10 bg-[#101016] p-5">
                <p className="text-sm font-semibold text-white">{review.title}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.25em] text-[#a3e635]">
                  {review.author} · {review.rating}/5 · {review.verifiedPurchase ? "verified purchase" : "community"}
                </p>
                <p className="mt-3 text-sm leading-7 text-white/65">{review.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-white">Related picks</h2>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {related
            .filter((entry) => entry.slug !== product.slug)
            .slice(0, 3)
            .map((entry) => (
              <ProductCard key={entry.id} product={entry} />
            ))}
        </div>
      </section>
    </div>
  );
}
