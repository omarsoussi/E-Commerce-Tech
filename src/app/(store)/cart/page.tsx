"use client";

import Image from "next/image";
import Link from "next/link";

import { formatPriceTND } from "@/lib/format";
import { useCartStore } from "@/stores/cart-store";

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const subtotal = items.reduce((sum, item) => sum + item.priceTND * item.quantity, 0);
  const codFee = items.length > 0 ? 7000 : 0;

  return (
    <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
      <section className="space-y-5 rounded-[2.5rem] border border-white/10 bg-white/5 p-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#a3e635]">Cart</p>
          <h1 className="mt-3 text-4xl font-semibold text-white">Review your gear</h1>
        </div>
        {items.length === 0 ? (
          <p className="rounded-[1.75rem] border border-dashed border-white/10 bg-[#101016] p-8 text-sm text-white/55">
            Your cart is empty. Explore the catalog and add products to test the checkout flow.
          </p>
        ) : (
          items.map((item) => (
            <div key={item.id} className="flex flex-col gap-4 rounded-[1.75rem] border border-white/10 bg-[#101016] p-5 sm:flex-row sm:items-center">
              <div className="rounded-[1.5rem] bg-[#f5f3ff] p-4">
                <Image src={item.image} alt={item.name} width={120} height={120} className="size-24 object-contain" />
              </div>
              <div className="flex-1">
                <p className="text-lg font-semibold text-white">{item.name}</p>
                <p className="mt-1 text-sm text-white/55">{formatPriceTND(item.priceTND)}</p>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  min={1}
                  value={item.quantity}
                  onChange={(event) => updateQuantity(item.id, Number(event.target.value))}
                  className="h-12 w-20 rounded-full border border-white/10 bg-transparent px-4 text-center text-white outline-none"
                />
                <button onClick={() => removeItem(item.id)} className="rounded-full border border-white/10 px-4 py-3 text-sm text-white/65">
                  Remove
                </button>
              </div>
            </div>
          ))
        )}
      </section>

      <aside className="rounded-[2.5rem] border border-white/10 bg-white/5 p-8">
        <h2 className="text-2xl font-semibold text-white">Order summary</h2>
        <div className="mt-6 space-y-4 text-sm text-white/65">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>{formatPriceTND(subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span>COD fee</span>
            <span>{formatPriceTND(codFee)}</span>
          </div>
          <div className="flex justify-between">
            <span>Estimated total</span>
            <span className="font-semibold text-white">{formatPriceTND(subtotal + codFee)}</span>
          </div>
        </div>
        <Link href="/checkout" className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-[#a3e635] px-5 py-3 font-semibold text-[#0f0f11]">
          Continue to checkout
        </Link>
      </aside>
    </div>
  );
}
