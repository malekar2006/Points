const settingGroups = [
  {
    title: 'Memberships',
    items: ['Auto-renew', 'Pause subscription', 'Upgrade plan'],
  },
  {
    title: 'Points',
    items: ['Point earning rate', 'Expiration policy', 'Double points campaigns'],
  },
  {
    title: 'Security',
    items: ['MFA', 'JWT', 'OAuth2'],
  },
  {
    title: 'Notifications',
    items: ['Email', 'SMS', 'Push notifications'],
  },
];

export default function SettingsPage() {
  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-3xl font-semibold">System Settings</h1>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {settingGroups.map((group) => (
            <section key={group.title} className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <h2 className="text-xl font-semibold">{group.title}</h2>
              <ul className="mt-4 space-y-3">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center justify-between rounded-xl bg-slate-950 px-4 py-3">
                    <span>{item}</span>
                    <button className="rounded-lg border border-slate-700 px-3 py-1 text-sm">Edit</button>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
