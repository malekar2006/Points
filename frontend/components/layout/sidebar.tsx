const navItems = [
  { name: 'Dashboard', href: '/dashboard' },
  { name: 'Customers', href: '/customers' },
  { name: 'Subscriptions', href: '/subscriptions' },
  { name: 'Memberships', href: '/memberships' },
  { name: 'Loyalty', href: '/loyalty' },
  { name: 'Rewards', href: '/rewards' },
  { name: 'Notifications', href: '/notifications' },
  { name: 'Payments', href: '/payments' },
  { name: 'Settings', href: '/settings' },
];

export function Sidebar() {
  return (
    <aside className="hidden w-72 border-r border-slate-800 bg-slate-950 p-6 md:block">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-cyan-400">Mall Hub</p>
        <h2 className="mt-2 text-2xl font-semibold">Membership</h2>
      </div>
      <nav className="mt-8 space-y-2">
        {navItems.map((item) => (
          <a
            key={item.name}
            href={item.href}
            className="block rounded-xl px-4 py-3 text-sm text-slate-300 transition hover:bg-slate-900 hover:text-white"
          >
            {item.name}
          </a>
        ))}
      </nav>
    </aside>
  );
}
