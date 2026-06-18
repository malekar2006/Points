export default function RegisterPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 p-6 text-white">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8">
        <h1 className="text-2xl font-semibold">Create account</h1>
        <p className="mt-2 text-sm text-slate-400">Join the mall membership program</p>
        <form className="mt-6 space-y-4">
          <div>
            <label className="mb-1 block text-sm text-slate-300">Full Name</label>
            <input className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3" placeholder="John Doe" />
          </div>
          <div>
            <label className="mb-1 block text-sm text-slate-300">Email</label>
            <input className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3" placeholder="john@example.com" />
          </div>
          <div>
            <label className="mb-1 block text-sm text-slate-300">Password</label>
            <input type="password" className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3" placeholder="••••••••" />
          </div>
          <button className="w-full rounded-xl bg-cyan-500 px-4 py-3 font-medium text-slate-950">Register</button>
        </form>
      </div>
    </main>
  );
}
