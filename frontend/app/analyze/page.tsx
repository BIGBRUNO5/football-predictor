import Link from "next/link";

const recommendations = [
  { market: "GG", odds: "1.78", edge: "+6.2%", risk: "Medium", note: "Good value with strong recent goal trends" },
  { market: "Over 2.5", odds: "1.92", edge: "+4.8%", risk: "Low", note: "More stable than the original accumulator leg" },
  { market: "Home win", odds: "2.10", edge: "+3.7%", risk: "Low", note: "Solid form and favorable price" },
];

const stats = [
  { label: "Estimated edge", value: "+8.4%" },
  { label: "Risk level", value: "Balanced" },
  { label: "Suggested stake", value: "1.4u" },
];

export default function AnalyzePage() {
  return (
    <main className="min-h-screen bg-slate-950 px-4 py-6 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 lg:flex-row">
        <aside className="w-full rounded-[24px] border border-slate-800 bg-slate-900/80 p-5 shadow-2xl shadow-black/20 lg:w-72">
          <div className="mb-6">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-300">Copilot</p>
            <h2 className="mt-2 text-xl font-semibold text-white">Betting assistant</h2>
          </div>

          <nav className="space-y-2">
            <Link href="/" className="flex items-center rounded-2xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-sm text-slate-300 transition hover:border-cyan-400/30 hover:text-white">
              Home
            </Link>
            <Link href="/analyze" className="flex items-center rounded-2xl border border-cyan-400/30 bg-cyan-500/10 px-4 py-3 text-sm font-medium text-cyan-200">
              Analyze slip
            </Link>
            <Link href="/predictions" className="flex items-center rounded-2xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-sm text-slate-300 transition hover:border-cyan-400/30 hover:text-white">
              Recommendations
            </Link>
            <Link href="/dashboard" className="flex items-center rounded-2xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-sm text-slate-300 transition hover:border-cyan-400/30 hover:text-white">
              Dashboard
            </Link>
          </nav>

          <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
            <p className="text-sm text-slate-400">Try prompt</p>
            <p className="mt-2 text-sm text-slate-200">“Make this safer”</p>
          </div>
        </aside>

        <section className="flex-1 space-y-6">
          <header className="rounded-[28px] border border-slate-800 bg-slate-900/80 p-6 shadow-2xl shadow-black/20">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-300">Analyze slip</p>
                <h1 className="mt-2 text-3xl font-semibold text-white">Upload, inspect, and optimize your bet</h1>
                <p className="mt-3 max-w-2xl text-slate-400">
                  Turn a screenshot of a Betika-style slip into a more thoughtful selection with odds, risk, and recommendation context.
                </p>
              </div>
              <button className="rounded-2xl border border-cyan-400/30 bg-cyan-500/10 px-4 py-2 font-medium text-cyan-200 transition hover:bg-cyan-500/20">
                Upload image
              </button>
            </div>
          </header>

          <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6">
              <div className="rounded-[28px] border border-slate-800 bg-slate-900/80 p-6 shadow-2xl shadow-black/20">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-cyan-300">Slip preview</p>
                    <h2 className="mt-1 text-xl font-semibold text-white">Detected selections</h2>
                  </div>
                  <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-sm text-emerald-300">Parsed</span>
                </div>

                <div className="mt-5 rounded-[24px] border border-dashed border-slate-700 bg-slate-950/70 p-8 text-center text-slate-400">
                  Screenshot preview will appear here after upload.
                </div>
              </div>

              <div className="rounded-[28px] border border-slate-800 bg-slate-900/80 p-6 shadow-2xl shadow-black/20">
                <p className="text-sm text-cyan-300">AI recommendations</p>
                <div className="mt-4 space-y-3">
                  {recommendations.map((item) => (
                    <div key={item.market} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 transition duration-200 hover:border-cyan-400/30 hover:-translate-y-0.5">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="font-semibold text-white">{item.market}</p>
                          <p className="mt-1 text-sm text-slate-400">{item.note}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-semibold text-cyan-300">{item.odds}</p>
                          <p className="text-xs text-slate-500">{item.edge}</p>
                        </div>
                      </div>
                      <div className="mt-3 flex items-center justify-between text-sm">
                        <span className="text-slate-500">Risk: {item.risk}</span>
                        <button className="rounded-full border border-slate-700 px-3 py-1 text-slate-300 transition hover:border-cyan-400/30 hover:text-white">
                          Apply
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-[28px] border border-slate-800 bg-slate-900/80 p-6 shadow-2xl shadow-black/20">
              <p className="text-sm text-cyan-300">Results panel</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Odds, risk, and recommendations</h2>

              <div className="mt-5 space-y-3">
                {stats.map((stat) => (
                  <div key={stat.label} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                    <p className="text-sm text-slate-400">{stat.label}</p>
                    <p className="mt-1 text-xl font-semibold text-white">{stat.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-[24px] border border-cyan-400/20 bg-cyan-500/10 p-4">
                <p className="text-sm font-medium text-cyan-200">Suggested strategy</p>
                <p className="mt-2 text-sm leading-6 text-slate-200">
                  Replace the riskiest accumulator legs with lower-variance markets that still preserve upside.
                </p>
              </div>

              <div className="mt-6 rounded-[24px] border border-slate-800 bg-slate-950/70 p-4">
                <p className="text-sm text-slate-400">Prompt</p>
                <div className="mt-2 flex items-center gap-2">
                  <input
                    placeholder="Ask the copilot..."
                    className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-200 outline-none placeholder:text-slate-500"
                  />
                  <button className="rounded-xl bg-cyan-500 px-3 py-2 text-sm font-medium text-slate-950 transition hover:bg-cyan-400">
                    Send
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
