const rewards = [
  { title: 'Free Coffee Voucher', type: 'Coupon', value: '5% Off', status: 'Available' },
  { title: 'Weekend Discount', type: 'Discount', value: '15% Off', status: 'Available' },
  { title: 'Birthday Gift', type: 'Gift', value: 'Free Item', status: 'Claimed' },
];

export default function RewardsPage() {
  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-3xl font-semibold">Rewards</h1>
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {rewards.map((reward) => (
            <div key={reward.title} className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
              <p className="text-sm text-slate-400">{reward.type}</p>
              <h2 className="mt-2 text-xl font-semibold">{reward.title}</h2>
              <p className="mt-3 text-sm text-cyan-300">{reward.value}</p>
              <button className="mt-4 rounded-xl bg-white px-4 py-2 text-sm text-slate-950">{reward.status}</button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
