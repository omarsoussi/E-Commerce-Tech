import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Headphones, Laptop, ShieldCheck, Smartphone, Sparkles, Truck } from "lucide-react";

import { ProductCard } from "@/components/product/product-card";
import { formatCompactNumber } from "@/lib/format";
import type { ProductEntity } from "@/server/domain/entities/product";

const trustFeatures = [
  {
    icon: BadgeCheck,
    title: "Premium products",
    description: "Original devices, warranty-backed, curated for Tunisia.",
  },
  {
    icon: Sparkles,
    title: "AI shopping help",
    description: "Gemini-powered product discovery, comparisons, and support.",
  },
  {
    icon: Truck,
    title: "Fast fulfillment",
    description: "Pickup, express, and COD-ready checkout built for local trust.",
  },
  {
    icon: ShieldCheck,
    title: "Secure by default",
    description: "Protected payments, validated inputs, and production-minded flows.",
  },
];

const categoryHighlights = [
  { icon: Laptop, label: "Laptops", description: "Creator, gaming, and business machines" },
  { icon: Smartphone, label: "Smartphones", description: "Flagship, midrange, and camera picks" },
  { icon: Headphones, label: "Audio", description: "ANC headphones, earbuds, and speakers" },
];

export function HomePage({
  featuredProducts,
  brands,
  categories,
}: {
  featuredProducts: ProductEntity[];
  brands: string[];
  categories: string[];
}) {
  return (
    <div className="space-y-8 pb-16">
      <section className="relative overflow-hidden rounded-[2.75rem] border border-white/10 bg-[radial-gradient(circle_at_top_left,_rgba(124,58,237,0.35),_transparent_35%),linear-gradient(135deg,#f5f3ff_0%,#ede9fe_42%,#d8d4fe_100%)] px-6 py-8 text-[#141418] sm:px-10 lg:px-14 lg:py-12">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="space-y-6">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/60 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#7c3aed]">
              <Sparkles className="size-4" />
              Next-gen gadgets
            </p>
            <div className="space-y-4">
              <h1 className="max-w-3xl text-5xl font-semibold leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
                Tech that <span className="text-[#7c3aed]">empowers</span> every day.
              </h1>
              <p className="max-w-xl text-lg leading-8 text-[#2f2f3a]">
                A premium Tunisian storefront for laptops, phones, accessories,
                and gaming gear with COD, AI-assisted shopping, and a sharp,
                trustworthy buying experience.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link href="/products" className="inline-flex items-center gap-3 rounded-full bg-[#a3e635] px-6 py-3 text-sm font-semibold text-[#0f0f11] transition hover:translate-x-1">
                Explore devices
                <ArrowRight className="size-4" />
              </Link>
              <Link href="/checkout" className="inline-flex items-center gap-3 rounded-full border border-[#141418]/10 bg-white/70 px-6 py-3 text-sm font-semibold text-[#141418]">
                Checkout flow
              </Link>
            </div>
          </div>

          <div className="relative grid min-h-[440px] place-items-center">
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,_rgba(124,58,237,0.28),transparent_62%)] blur-3xl" />
            <div className="relative z-10 grid gap-5 md:grid-cols-2">
              {featuredProducts.slice(0, 4).map((product, index) => (
                <div
                  key={product.id}
                  className={`rounded-[2rem] border border-white/45 bg-white/75 p-5 shadow-[0_25px_90px_rgba(124,58,237,0.18)] ${
                    index === 0 ? "md:translate-y-10" : ""
                  }`}
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={280}
                    height={240}
                    className="h-36 w-full object-contain"
                  />
                  <p className="mt-4 text-sm font-semibold">{product.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 rounded-[2.5rem] border border-white/10 bg-[#14141a] p-6 lg:grid-cols-4">
        {trustFeatures.map((feature) => (
          <div key={feature.title} className="rounded-[2rem] border border-white/6 bg-white/[0.02] p-5">
            <feature.icon className="size-8 text-[#a3e635]" />
            <h2 className="mt-5 text-lg font-semibold text-white">{feature.title}</h2>
            <p className="mt-2 text-sm leading-6 text-white/65">{feature.description}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[2.5rem] border border-[#7c3aed]/35 bg-[linear-gradient(135deg,#7c3aed_0%,#3b1b75_100%)] p-7">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-white/65">Flash sale now live</p>
          <h2 className="mt-3 max-w-xl text-3xl font-semibold text-white">
            Save on premium laptops, flagship phones, and hybrid work gear.
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-7 text-white/70">
            COD stays available, express shipping is configurable, and every
            product card is ready for wishlist, compare, and AI-guided support.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {categoryHighlights.map((item) => (
              <div key={item.label} className="rounded-[1.75rem] bg-black/20 p-5">
                <item.icon className="size-7 text-[#a3e635]" />
                <h3 className="mt-4 text-lg font-semibold text-white">{item.label}</h3>
                <p className="mt-2 text-sm leading-6 text-white/65">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4 rounded-[2.5rem] border border-white/10 bg-[#121218] p-6">
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Premium products", value: "120+" },
              { label: "Happy customers", value: formatCompactNumber(2_500_000) },
              { label: "Satisfaction rate", value: "98%" },
              { label: "Support coverage", value: "24/7" },
            ].map((stat) => (
              <div key={stat.label} className="rounded-[1.75rem] border border-white/6 bg-white/[0.02] p-5">
                <p className="text-2xl font-semibold text-white">{stat.value}</p>
                <p className="mt-2 text-sm text-white/60">{stat.label}</p>
              </div>
            ))}
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(124,58,237,0.25),rgba(163,230,53,0.12))] p-6">
            <p className="text-sm uppercase tracking-[0.25em] text-[#a3e635]">Built for the future</p>
            <p className="mt-4 text-xl font-semibold text-white">Ready to upgrade your tech?</p>
            <p className="mt-2 text-sm leading-7 text-white/65">
              Join millions who trust NEXORA for curated devices, practical
              guidance, and a cleaner way to shop.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#a3e635]">Top picks</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">Most loved products</h2>
          </div>
          <div className="text-sm text-white/55">{brands.length} brands · {categories.length} categories</div>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="grid gap-4 rounded-[2.5rem] border border-white/10 bg-white/5 p-6 lg:grid-cols-3">
        {[1, 2, 3].map((number) => (
          <div key={number} className="overflow-hidden rounded-[2rem] border border-white/10 bg-[#121218]">
            <Image
              src={`/ads/ad-${number}.png`}
              alt={`NEXORA promotional creative ${number}`}
              width={960}
              height={720}
              className="h-72 w-full object-cover"
            />
          </div>
        ))}
      </section>
    </div>
  );
}
