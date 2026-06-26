import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#0b0b0d]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 text-sm text-white/65 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#a3e635]">
            NEXORA Tunisia
          </p>
          <p className="mt-4 max-w-sm leading-7">
            A production-ready Tunisian tech storefront for premium devices,
            trusted support, and a sharp digital shopping experience.
          </p>
        </div>
        <div>
          <p className="font-semibold text-white">Explore</p>
          <div className="mt-4 flex flex-col gap-3">
            <Link href="/products">Products</Link>
            <Link href="/compare">Compare</Link>
            <Link href="/checkout">Checkout</Link>
          </div>
        </div>
        <div>
          <p className="font-semibold text-white">Account</p>
          <div className="mt-4 flex flex-col gap-3">
            <Link href="/account">Dashboard</Link>
            <Link href="/wishlist">Wishlist</Link>
            <Link href="/cart">Cart</Link>
          </div>
        </div>
        <div>
          <p className="font-semibold text-white">Operations</p>
          <div className="mt-4 space-y-3">
            <p>Business hours: Mon-Sat 08:30-18:00</p>
            <p>Email: support@nexora.tn</p>
            <p>COD fee: 7 DT</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
