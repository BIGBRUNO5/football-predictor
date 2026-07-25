const stats = [
  { label: "Signed in", value: "Active" },
  { label: "Today’s picks", value: "3" },
  { label: "Avg. edge", value: "+14.8%" },
  { label: "Risk mode", value: "Balanced" },
];

const games = [
  { name: "Arsenal vs Chelsea", selected: true, pick: "GG" },
  { name: "Inter vs Napoli", selected: true, pick: "Draw" },
  { name: "Real Madrid vs Sevilla", selected: false, pick: "Over 2.5" },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <header className="rounded-[32px] border border-slate-800 bg-slate-900/80 p-8 shadow-2xl shadow-black/20">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-300">Premium dashboard</p>
              <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">Welcome back, Kevo</h1>
              <p className="mt-3 max-w-2xl text-slate-400">
                Your daily picks are ready. Choose the games you want analyzed and we will help you find the strongest outcome.
              </p>
            </div>
            <div className="rounded-2xl border border-cyan-400/20 bg-cyan-500/10 px-4 py-3 text-sm text-cyan-200">
              Signed in and ready
            </div>
          </div>
        </header>

        <section className="grid gap-4 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 transition hover:border-cyan-400/30">
              <p className="text-sm text-slate-400">{stat.label}</p>
              <p className="mt-3 text-3xl font-semibold text-white">{stat.value}</p>
            </div>
          ))}
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-[28px] border border-slate-800 bg-slate-900/80 p-6 shadow-2xl shadow-black/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-cyan-300">Selected games</p>
                <h2 className="text-xl font-semibold text-white">Your checklist</h2>
              </div>
              <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-sm text-emerald-300">2 selected</span>
            </div>

            <div className="mt-5 space-y-3">
              {games.map((game) => (
                <label key={game.name} className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-950/70 px-4 py-3 transition hover:border-cyan-400/30">
                  <div className="flex items-center gap-3">
                    <input type="checkbox" defaultChecked={game.selected} className="h-4 w-4 rounded border-slate-700 bg-slate-900" />
                    <div>
                      <p className="font-medium text-white">{game.name}</p>
                      <p className="text-sm text-slate-400">Suggested pick: {game.pick}</p>
                    </div>
                  </div>
                  <span className="text-sm text-slate-500">{game.selected ? "Included" : "Optional"}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="rounded-[28px] border border-slate-800 bg-slate-900/80 p-6 shadow-2xl shadow-black/20">
            <p className="text-sm text-cyan-300">Optimal outcome</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">Best recommendation for your selection</h2>

            <div className="mt-5 rounded-[24px] border border-cyan-400/20 bg-cyan-500/10 p-5">
              <p className="text-sm text-cyan-200">Recommended outcome</p>
              <p className="mt-2 text-3xl font-semibold text-white">GG + Over 2.5</p>
              <p className="mt-3 text-sm leading-6 text-slate-200">
                This combination offers the best balance of value, probability, and lower variance for the games you selected.
              </p>
            </div>

            <div className="mt-4 rounded-2xl border border-slate-800 bg-slate-950/70 p-4 text-sm text-slate-400">
              <p className="font-medium text-white">Why this is strong</p>
              <p className="mt-2 leading-6">The selected games show consistent attacking trends, strong goal potential, and an edge over the market price.</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
