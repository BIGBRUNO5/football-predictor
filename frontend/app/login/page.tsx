import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 lg:flex-row">
        <div className="flex-1 rounded-[28px] border border-slate-800 bg-slate-900/80 p-8 shadow-2xl shadow-black/20">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-300">Access your account</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Welcome back</h1>
          <p className="mt-3 text-slate-400">
            Sign in to see your daily recommendations and personalize your analysis.
          </p>

          <div className="mt-6 space-y-4">
            <div>
              <label className="mb-2 block text-sm text-slate-400">Email</label>
              <input className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none" placeholder="you@example.com" />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Password</label>
              <input type="password" className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none" placeholder="••••••••" />
            </div>
            <button className="w-full rounded-2xl bg-cyan-500 px-4 py-3 font-medium text-slate-950 transition hover:bg-cyan-400">
              Sign in
            </button>
          </div>
        </div>

        <div className="flex-1 rounded-[28px] border border-slate-800 bg-slate-900/80 p-8 shadow-2xl shadow-black/20">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-300">What happens after login</p>
          <div className="mt-5 space-y-3">
            {[
              "See the daily predictions we recommend.",
              "Choose the games you want to analyze.",
              "Get an optimized outcome based on your selected games.",
            ].map((item) => (
              <div key={item} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 text-sm text-slate-300">
                {item}
              </div>
            ))}
          </div>
          <Link href="/predictions" className="mt-6 inline-flex rounded-2xl border border-slate-700 px-4 py-2 text-sm font-medium text-white transition hover:border-cyan-400/30 hover:text-cyan-200">
            Continue to predictions
          </Link>
        </div>
      </div>
    </main>
  );
}
