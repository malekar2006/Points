const notifications = [
  { title: 'Subscription renewed', channel: 'Email', status: 'Sent' },
  { title: 'New reward available', channel: 'Push', status: 'Scheduled' },
  { title: 'Points added', channel: 'SMS', status: 'Delivered' },
];

export default function NotificationsPage() {
  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-3xl font-semibold">Notifications</h1>
        <div className="mt-6 space-y-4">
          {notifications.map((item) => (
            <div key={item.title} className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-semibold">{item.title}</h2>
                  <p className="text-sm text-slate-400">Channel: {item.channel}</p>
                </div>
                <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-sm text-cyan-300">{item.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
