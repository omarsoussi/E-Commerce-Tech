"use client";

import Link from "next/link";
import { Menu, Search, ShoppingBag, Star } from "lucide-react";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import { useCartStore } from "@/stores/cart-store";
import { useWishlistStore } from "@/stores/wishlist-store";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/compare", label: "Compare" },
  { href: "/wishlist", label: "Wishlist" },
  { href: "/account", label: "Account" },
  { href: "/admin", label: "Admin" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const itemCount = useCartStore((state) =>
    state.items.reduce((count, item) => count + item.quantity, 0),
  );
  const wishlistCount = useWishlistStore((state) => state.slugs.length);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0f0f11]/85 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center gap-6 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 text-sm font-semibold tracking-[0.3em] text-white uppercase">
          <span className="grid size-10 place-items-center rounded-2xl bg-white/10 text-[#a3e635]">N</span>
          NEXORA
        </Link>

        <nav className="hidden items-center gap-2 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-full px-4 py-2 text-sm text-white/70 transition hover:bg-white/8 hover:text-white",
                pathname === link.href && "bg-white/10 text-white",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/60 md:flex">
            <Search className="size-4" />
            Search products, brands, or specs
          </div>
          <Link href="/wishlist" className="relative rounded-full border border-white/10 bg-white/5 p-3 text-white/80 transition hover:text-white">
            <Star className="size-4" />
            {wishlistCount > 0 ? (
              <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-[#a3e635] text-[10px] font-bold text-[#0f0f11]">
                {wishlistCount}
              </span>
            ) : null}
          </Link>
          <Link href="/cart" className="relative rounded-full border border-white/10 bg-white/5 p-3 text-white/80 transition hover:text-white">
            <ShoppingBag className="size-4" />
            {itemCount > 0 ? (
              <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-[#7c3aed] text-[10px] font-bold text-white">
                {itemCount}
              </span>
            ) : null}
          </Link>
          <button className="rounded-full border border-white/10 bg-white/5 p-3 text-white lg:hidden">
            <Menu className="size-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
