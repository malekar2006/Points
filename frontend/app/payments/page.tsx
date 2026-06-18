const paymentRows = [
  { id: 'INV-1001', customer: 'Ahmed Al-Sayed', method: 'Visa', amount: '$199', status: 'Paid' },
  { id: 'INV-1002', customer: 'Sara Hassan', method: 'Apple Pay', amount: '$49', status: 'Pending' },
  { id: 'INV-1003', customer: 'Omar Khalid', method: 'Bank Transfer', amount: '$99', status: 'Refunded' },
];

export default function PaymentsPage() {
  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-3xl font-semibold">Payments</h1>
        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-800 text-slate-300">
              <tr>
                <th className="p-4">Invoice</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Method</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {paymentRows.map((row) => (
                <tr key={row.id} className="border-t border-slate-800">
                  <td className="p-4">{row.id}</td>
                  <td className="p-4">{row.customer}</td>
                  <td className="p-4">{row.method}</td>
                  <td className="p-4">{row.amount}</td>
                  <td className="p-4">{row.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
