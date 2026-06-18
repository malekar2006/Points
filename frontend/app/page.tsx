export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.12),_transparent_30%)]" />
        <div className="mx-auto max-w-7xl px-6 pb-16 pt-16 lg:px-10">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-10 shadow-2xl backdrop-blur">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">Customer Subscription Platform</p>
            <h1 className="mt-4 max-w-4xl text-5xl font-semibold leading-tight">Mall Membership & Loyalty System</h1>
            <p className="mt-4 max-w-3xl text-slate-300">
              A scalable enterprise solution for subscriptions, points, rewards, cashback, referrals, payments, digital cards, and AI-driven customer insights.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="/dashboard" className="rounded-xl bg-cyan-500 px-6 py-3 font-medium text-slate-950">Open Dashboard</a>
              <a href="/memberships" className="rounded-xl border border-slate-700 px-6 py-3 font-medium">Explore Plans</a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16 lg:px-10">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { label: 'Total Subscribers', value: '128,420' },
            { label: 'Active Members', value: '96,180' },
            { label: 'Monthly Revenue', value: '$1.24M' },
          ].map((card) => (
            <div key={card.label} className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <p className="text-sm text-slate-400">{card.label}</p>
              <h2 className="mt-2 text-3xl font-semibold">{card.value}</h2>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16 lg:px-10">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {[
            'Membership Tiers',
            'Loyalty & Rewards',
            'Cashback & Referrals',
            'Payments & Billing',
            'Digital Cards',
            'AI Insights'
          ].map((module) => (
            <div key={module} className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <h3 className="text-lg font-semibold">{module}</h3>
              <p className="mt-2 text-sm text-slate-400">Enterprise-ready capabilities for modern mall operations.</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
