const stats = [
  { label: 'Total Subscribers', value: '128,420', change: '+12.4%' },
  { label: 'Active Members', value: '96,180', change: '+8.9%' },
  { label: 'Renewal Rate', value: '74.2%', change: '+3.1%' },
  { label: 'Revenue', value: '$1.24M', change: '+18.5%' },
];

const recentCustomers = [
  { name: 'Ahmed Al-Sayed', tier: 'Gold', points: 1240, status: 'Active' },
  { name: 'Sara Hassan', tier: 'Platinum', points: 4200, status: 'Active' },
  { name: 'Omar Khalid', tier: 'Silver', points: 580, status: 'Pending' },
];

const planUsage = [
  { name: 'Gold', value: 42 },
  { name: 'Platinum', value: 28 },
  { name: 'Silver', value: 18 },
  { name: 'Bronze', value: 12 },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-cyan-400">Overview</p>
            <h1 className="mt-1 text-3xl font-semibold">Admin Dashboard</h1>
          </div>
          <button className="rounded-xl bg-cyan-500 px-4 py-2 text-slate-950">Export Report</button>
        </div>

        <section className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
              <p className="text-sm text-slate-400">{stat.label}</p>
              <div className="mt-2 flex items-end justify-between">
                <h2 className="text-2xl font-semibold">{stat.value}</h2>
                <span className="text-sm text-emerald-400">{stat.change}</span>
              </div>
            </div>
          ))}
        </section>

        <section className="mt-6 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Revenue Trend</h3>
              <span className="text-sm text-slate-400">Last 7 months</span>
            </div>
            <div className="mt-6 flex h-64 items-end gap-3">
              {[40, 65, 52, 78, 88, 110, 96].map((height, index) => (
                <div key={index} className="flex-1 rounded-t-xl bg-gradient-to-t from-cyan-500 to-blue-400" style={{ height: `${height}px` }} />
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h3 className="text-lg font-semibold">Plan Usage</h3>
            <div className="mt-4 space-y-3">
              {planUsage.map((item) => (
                <div key={item.name}>
                  <div className="flex items-center justify-between text-sm">
                    <span>{item.name}</span>
                    <span>{item.value}%</span>
                  </div>
                  <div className="mt-1 h-2 rounded-full bg-slate-800">
                    <div className="h-2 rounded-full bg-cyan-500" style={{ width: `${item.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h3 className="text-lg font-semibold">Recent Customers</h3>
            <div className="mt-4 space-y-4">
              {recentCustomers.map((customer) => (
                <div key={customer.name} className="flex items-center justify-between border-b border-slate-800 pb-3 last:border-none last:pb-0">
                  <div>
                    <p className="font-medium">{customer.name}</p>
                    <p className="text-sm text-slate-400">{customer.tier}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-slate-300">{customer.points} pts</p>
                    <p className="text-xs text-emerald-400">{customer.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h3 className="text-lg font-semibold">AI Recommendations</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li>Offer Gold upgrade to high-value shoppers</li>
              <li>Send birthday bonus to 12 customers today</li>
              <li>Increase coupon exposure for Platinum segment</li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
