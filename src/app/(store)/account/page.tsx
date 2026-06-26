export default function AccountPage() {
  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <section className="rounded-[2.5rem] border border-white/10 bg-white/5 p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#a3e635]">Account dashboard</p>
        <h1 className="mt-3 text-4xl font-semibold text-white">Loyalty, orders, and saved products</h1>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            { label: "Loyalty points", value: "840" },
            { label: "Tier", value: "Silver" },
            { label: "Wishlist", value: "12 items" },
          ].map((card) => (
            <div key={card.label} className="rounded-[1.75rem] border border-white/10 bg-[#101016] p-5">
              <p className="text-sm text-white/55">{card.label}</p>
              <p className="mt-3 text-3xl font-semibold text-white">{card.value}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="rounded-[2.5rem] border border-white/10 bg-white/5 p-8">
        <h2 className="text-2xl font-semibold text-white">Demo sign-in</h2>
        <div className="mt-6 space-y-3 rounded-[1.75rem] border border-white/10 bg-[#101016] p-6 text-sm text-white/65">
          <p>Admin: `admin@nexora.tn` / `Admin1234!`</p>
          <p>Customer: `customer@nexora.tn` / `Customer1234!`</p>
          <p>NextAuth v5 route scaffolding is included and ready for real providers through `.env.local`.</p>
        </div>
      </section>
    </div>
  );
}
