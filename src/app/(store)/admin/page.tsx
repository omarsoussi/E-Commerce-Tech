"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis } from "recharts";

const salesData = [
  { name: "Mon", sales: 12 },
  { name: "Tue", sales: 18 },
  { name: "Wed", sales: 15 },
  { name: "Thu", sales: 24 },
  { name: "Fri", sales: 28 },
  { name: "Sat", sales: 21 },
];

export default function AdminPage() {
  return (
    <div className="space-y-8">
      <div className="rounded-[2.5rem] border border-white/10 bg-white/5 p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#a3e635]">Admin console</p>
        <h1 className="mt-3 text-4xl font-semibold text-white">Commerce operations and analytics</h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-white/65">
          This surface is ready for product CRUD, order management, support
          tickets, invoices, and analytics expansion.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <section className="rounded-[2.5rem] border border-white/10 bg-white/5 p-8">
          <h2 className="text-2xl font-semibold text-white">Sales overview</h2>
          <div className="mt-8 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.45)" />
                <Tooltip />
                <Bar dataKey="sales" fill="#a3e635" radius={[12, 12, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="grid gap-4">
          {[
            { label: "Orders in processing", value: "24" },
            { label: "Open support tickets", value: "6" },
            { label: "Flash sale products", value: "18" },
          ].map((card) => (
            <div key={card.label} className="rounded-[2rem] border border-white/10 bg-white/5 p-6">
              <p className="text-sm text-white/55">{card.label}</p>
              <p className="mt-3 text-3xl font-semibold text-white">{card.value}</p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
