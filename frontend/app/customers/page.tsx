const sampleCustomers = [
  { id: 'cust_001', name: 'Ahmed Al-Sayed', email: 'ahmed@example.com', tier: 'Gold', status: 'Active' },
  { id: 'cust_002', name: 'Sara Hassan', email: 'sara@example.com', tier: 'Platinum', status: 'Active' },
  { id: 'cust_003', name: 'Omar Khalid', email: 'omar@example.com', tier: 'Silver', status: 'Pending' },
];

export default function CustomersPage() {
  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-semibold">Customers</h1>
          <button className="rounded-xl bg-cyan-500 px-4 py-2 text-slate-950">Add Customer</button>
        </div>
        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-800 text-slate-300">
              <tr>
                <th className="p-4">Customer</th>
                <th className="p-4">Email</th>
                <th className="p-4">Tier</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {sampleCustomers.map((customer) => (
                <tr key={customer.id} className="border-t border-slate-800">
                  <td className="p-4">{customer.name}</td>
                  <td className="p-4">{customer.email}</td>
                  <td className="p-4">{customer.tier}</td>
                  <td className="p-4">{customer.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
