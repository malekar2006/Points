const loyaltyItems = [
  { title: 'Earn Points', value: '1 point per $1' },
  { title: 'Birthday Bonus', value: '500 bonus points' },
  { title: 'Referral Rewards', value: '250 points each' },
  { title: 'Seasonal Campaigns', value: '2x points weekends' },
];

export default function LoyaltyPage() {
  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-3xl font-semibold">Loyalty & Rewards</h1>
        <section className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">Current Balance</p>
            <h2 className="mt-2 text-4xl font-semibold">3,420 pts</h2>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">Tier Progress</p>
            <div className="mt-3 h-3 rounded-full bg-slate-800">
              <div className="h-3 w-3/4 rounded-full bg-cyan-500" />
            </div>
          </div>
        </section>

        <section className="mt-6 grid gap-4 md:grid-cols-2">
          {loyaltyItems.map((item) => (
            <div key={item.title} className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="mt-1 text-sm text-slate-400">{item.value}</p>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
