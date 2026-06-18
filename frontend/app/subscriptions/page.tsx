const subscriptions = [
  { id: 'sub_001', customer: 'Ahmed Al-Sayed', plan: 'Gold', frequency: 'Monthly', status: 'Active' },
  { id: 'sub_002', customer: 'Sara Hassan', plan: 'Platinum', frequency: 'Annual', status: 'Active' },
  { id: 'sub_003', customer: 'Omar Khalid', plan: 'Silver', frequency: 'Quarterly', status: 'Paused' },
];

export default function SubscriptionsPage() {
  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-3xl font-semibold">Subscriptions</h1>
        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-800 text-slate-300">
              <tr>
                <th className="p-4">ID</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Plan</th>
                <th className="p-4">Frequency</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {subscriptions.map((item) => (
                <tr key={item.id} className="border-t border-slate-800">
                  <td className="p-4">{item.id}</td>
                  <td className="p-4">{item.customer}</td>
                  <td className="p-4">{item.plan}</td>
                  <td className="p-4">{item.frequency}</td>
                  <td className="p-4">{item.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
