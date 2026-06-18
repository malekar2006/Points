const tiers = [
  { name: 'Free', price: '$0', discount: '0%', cashback: '0%', benefits: 3 },
  { name: 'Bronze', price: '$19', discount: '5%', cashback: '1%', benefits: 6 },
  { name: 'Silver', price: '$49', discount: '8%', cashback: '2%', benefits: 9 },
  { name: 'Gold', price: '$99', discount: '12%', cashback: '3%', benefits: 12 },
  { name: 'Platinum', price: '$199', discount: '18%', cashback: '5%', benefits: 15 },
  { name: 'VIP', price: '$399', discount: '25%', cashback: '7%', benefits: 20 },
];

export default function MembershipsPage() {
  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-3xl font-semibold">Membership Plans</h1>
        <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {tiers.map((tier) => (
            <div key={tier.name} className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">{tier.name}</h2>
                <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-sm text-cyan-300">{tier.price}</span>
              </div>
              <p className="mt-4 text-sm text-slate-400">Benefits: {tier.benefits}</p>
              <p className="mt-1 text-sm text-slate-400">Discount: {tier.discount}</p>
              <p className="mt-1 text-sm text-slate-400">Cashback: {tier.cashback}</p>
              <button className="mt-6 w-full rounded-xl bg-white px-4 py-2 text-slate-950">Choose Plan</button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
