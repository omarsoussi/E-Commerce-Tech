"use client";

import { useMemo, useState } from "react";

import { GOVERNORATES } from "@/lib/constants";
import { formatPriceTND } from "@/lib/format";
import { useCartStore } from "@/stores/cart-store";

export default function CheckoutPage() {
  const [delivery, setDelivery] = useState<"standard" | "express" | "pickup">("standard");
  const [payment, setPayment] = useState<"stripe" | "cod">("cod");
  const items = useCartStore((state) => state.items);
  const clear = useCartStore((state) => state.clear);

  const subtotal = items.reduce((sum, item) => sum + item.priceTND * item.quantity, 0);
  const deliveryFee = delivery === "express" ? 15000 : 0;
  const codFee = payment === "cod" ? 7000 : 0;
  const total = subtotal + deliveryFee + codFee;

  const governorateOptions = useMemo(() => GOVERNORATES, []);

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <section className="space-y-6 rounded-[2.5rem] border border-white/10 bg-white/5 p-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#a3e635]">Checkout</p>
          <h1 className="mt-3 text-4xl font-semibold text-white">Tunisian-ready checkout flow</h1>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <input placeholder="Full name" className="h-12 rounded-full border border-white/10 bg-[#101016] px-5 text-white outline-none" />
          <input placeholder="+216 55 123 456" className="h-12 rounded-full border border-white/10 bg-[#101016] px-5 text-white outline-none" />
          <select className="h-12 rounded-full border border-white/10 bg-[#101016] px-5 text-white outline-none">
            {governorateOptions.map((entry) => (
              <option key={entry} value={entry}>{entry}</option>
            ))}
          </select>
          <input placeholder="City" className="h-12 rounded-full border border-white/10 bg-[#101016] px-5 text-white outline-none" />
          <input placeholder="Street address" className="h-12 rounded-full border border-white/10 bg-[#101016] px-5 text-white outline-none md:col-span-2" />
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {[
            { id: "standard", label: "Standard", note: "Free over 200 DT" },
            { id: "express", label: "Express", note: "+15 DT" },
            { id: "pickup", label: "Pickup", note: "Free" },
          ].map((option) => (
            <button
              key={option.id}
              onClick={() => setDelivery(option.id as typeof delivery)}
              className={`rounded-[1.75rem] border p-5 text-left ${
                delivery === option.id
                  ? "border-[#a3e635] bg-[#a3e635]/10"
                  : "border-white/10 bg-[#101016]"
              }`}
            >
              <p className="font-semibold text-white">{option.label}</p>
              <p className="mt-2 text-sm text-white/55">{option.note}</p>
            </button>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {[
            { id: "stripe", label: "Stripe card", note: "3D Secure capable" },
            { id: "cod", label: "Cash on delivery", note: "Adds 7 DT in real time" },
          ].map((option) => (
            <button
              key={option.id}
              onClick={() => setPayment(option.id as typeof payment)}
              className={`rounded-[1.75rem] border p-5 text-left ${
                payment === option.id
                  ? "border-[#7c3aed] bg-[#7c3aed]/10"
                  : "border-white/10 bg-[#101016]"
              }`}
            >
              <p className="font-semibold text-white">{option.label}</p>
              <p className="mt-2 text-sm text-white/55">{option.note}</p>
            </button>
          ))}
        </div>

        <button
          onClick={() => clear()}
          className="rounded-full bg-[#a3e635] px-6 py-3 font-semibold text-[#0f0f11]"
        >
          Simulate success and clear cart
        </button>
      </section>

      <aside className="rounded-[2.5rem] border border-white/10 bg-white/5 p-8">
        <h2 className="text-2xl font-semibold text-white">Summary</h2>
        <div className="mt-6 space-y-4 text-sm text-white/65">
          <div className="flex justify-between"><span>Subtotal</span><span>{formatPriceTND(subtotal)}</span></div>
          <div className="flex justify-between"><span>Delivery</span><span>{formatPriceTND(deliveryFee)}</span></div>
          <div className="flex justify-between"><span>COD fee</span><span>{formatPriceTND(codFee)}</span></div>
          <div className="flex justify-between"><span>Total</span><span className="font-semibold text-white">{formatPriceTND(total)}</span></div>
        </div>
      </aside>
    </div>
  );
}
