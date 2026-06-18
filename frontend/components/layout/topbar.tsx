export function Topbar() {
  return (
    <header className="flex items-center justify-between border-b border-slate-800 bg-slate-950 px-6 py-4">
      <div>
        <p className="text-sm text-slate-400">Good morning</p>
        <h3 className="text-lg font-semibold text-white">Welcome back</h3>
      </div>
      <div className="flex items-center gap-3">
        <button className="rounded-xl border border-slate-700 px-4 py-2 text-sm text-slate-200">Search</button>
        <button className="rounded-xl bg-cyan-500 px-4 py-2 text-sm text-slate-950">New Campaign</button>
      </div>
    </header>
  );
}
