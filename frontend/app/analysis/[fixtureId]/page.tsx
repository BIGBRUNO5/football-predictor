type Props = {
  params: { fixtureId: string };
};

export default function AnalysisPage({ params }: Props) {
  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="rounded-3xl border border-slate-800 bg-slate-900/80 p-8 shadow-2xl shadow-black/20">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-300">Betika slip analysis</p>
          <h1 className="mt-2 text-3xl font-semibold">Fixture {params.fixtureId}</h1>
          <p className="mt-3 max-w-2xl text-slate-400">
            This view is designed to show how a screenshot-derived selection can be evaluated with form, expected goals, and odds context before you commit.
          </p>
        </header>

        <section className="grid gap-4 md:grid-cols-3">
          {[
            ["Home form", "W W D L"],
            ["Away form", "D W L W"],
            ["Recent xG", "2.14"],
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
              <p className="text-sm text-slate-400">{label}</p>
              <p className="mt-3 text-2xl font-semibold text-white">{value}</p>
            </div>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
            <h2 className="text-xl font-semibold text-white">Key signals</h2>
            <div className="mt-5 space-y-3">
              {[
                ["Shot quality", "Above league average"],
                ["Defensive pressure", "High"],
                ["Momentum", "Positive"],
              ].map(([label, detail]) => (
                <div key={label} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                  <p className="font-medium text-white">{label}</p>
                  <p className="mt-1 text-sm text-slate-400">{detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
            <h2 className="text-xl font-semibold text-white">Suggested angle</h2>
            <p className="mt-3 text-slate-400">
              Consider a value bet when the model probability exceeds the implied market probability by at least 5%.
            </p>
            <div className="mt-5 rounded-2xl border border-cyan-500/20 bg-cyan-500/10 p-4 text-cyan-200">
              <p className="font-semibold">Projected edge: +8.4%</p>
              <p className="mt-1 text-sm">This fixture has strong expected-value characteristics based on recent form and market movement.</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
