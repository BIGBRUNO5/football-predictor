import Link from "next/link";

const welcomePoints = [
  "We help you understand what to stake on each day.",
  "You get daily predictions that are explained clearly.",
  "If something feels off, you can choose the games you want analyzed.",
];

const dailyPicks = [
  { game: "Arsenal vs Chelsea", pick: "GG", odds: "1.78", confidence: "High" },
  { game: "Inter vs Napoli", pick: "Draw", odds: "3.20", confidence: "Medium" },
  { game: "Real Madrid vs Sevilla", pick: "Over 2.5", odds: "1.92", confidence: "High" },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.15),_transparent_45%),linear-gradient(135deg,_#020617_0%,_#0f172a_100%)] px-4 py-8 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <header className="overflow-hidden rounded-[32px] border border-cyan-400/20 bg-slate-900/80 shadow-2xl shadow-black/30 backdrop-blur">
          <div className="grid gap-8 p-8 lg:grid-cols-[1.15fr_0.85fr] lg:p-10">
            <div className="max-w-2xl">
              <p className="mb-3 inline-flex rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-sm font-medium text-cyan-200">
                Welcome to your betting copilot
              </p>
              <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                We help you make better decisions before you stake.
              </h1>
              <p className="mt-4 text-lg leading-8 text-slate-300">
                Get daily football predictions, understand why they matter, and if you want a different angle, choose the games you care about and we will analyze them for you.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/login" className="rounded-2xl bg-cyan-500 px-5 py-3 font-medium text-slate-950 transition hover:bg-cyan-400">
                  Log in
                </Link>
                <Link href="/predictions" className="rounded-2xl border border-white/20 bg-white/10 px-5 py-3 font-medium text-white transition hover:bg-white/20">
                  See today’s picks
                </Link>
              </div>
            </div>

            <div className="rounded-[24px] border border-white/10 bg-slate-950/70 p-6">
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-300">What we do</p>
              <div className="mt-5 space-y-3">
                {welcomePoints.map((point) => (
                  <div key={point} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 text-sm text-slate-300">
                    {point}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </header>

        <section className="rounded-[28px] border border-white/10 bg-slate-900/70 p-6 shadow-xl shadow-black/20 backdrop-blur">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm text-cyan-300">Today’s recommended picks</p>
              <h2 className="text-2xl font-semibold text-white">Daily predictions for you</h2>
            </div>
            <Link href="/analyze" className="rounded-2xl border border-cyan-400/30 bg-cyan-500/10 px-4 py-2 font-medium text-cyan-200 transition hover:bg-cyan-500/20">
              Analyze selected games
            </Link>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {dailyPicks.map((pick) => (
              <div key={pick.game} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 transition duration-200 hover:border-cyan-400/30 hover:-translate-y-0.5">
                <p className="text-sm text-slate-400">{pick.game}</p>
                <p className="mt-3 text-xl font-semibold text-white">{pick.pick}</p>
                <div className="mt-4 flex items-center justify-between text-sm text-slate-400">
                  <span>Odds: {pick.odds}</span>
                  <span className="rounded-full bg-emerald-500/10 px-2 py-1 text-emerald-300">{pick.confidence}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-[28px] border border-white/10 bg-slate-900/70 p-6 shadow-xl shadow-black/20 backdrop-blur">
            <p className="text-sm text-cyan-300">How it works</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">A simple experience for every user</h2>
            <div className="mt-5 space-y-3">
              {[
                ["1. Sign in", "Access your personalized dashboard and daily picks."],
                ["2. Review today’s recommendations", "See the predictions we believe are strongest for the day."],
                ["3. Choose or describe the games", "If you want a different angle, select the games and we analyze them for you."],
              ].map(([title, detail]) => (
                <div key={title} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                  <p className="font-medium text-white">{title}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-400">{detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-slate-900/70 p-6 shadow-xl shadow-black/20 backdrop-blur">
            <p className="text-sm text-cyan-300">User flow</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">Login, review, then personalize</h2>
            <div className="mt-5 rounded-[24px] border border-slate-800 bg-slate-950/70 p-4">
              <p className="text-sm text-slate-400">Suggested action</p>
              <p className="mt-2 text-lg font-semibold text-white">Choose the games you want analyzed and we will show the best outcome.</p>
            </div>
            <div className="mt-4 flex gap-3">
              <Link href="/login" className="flex-1 rounded-2xl bg-cyan-500 px-4 py-3 text-center font-medium text-slate-950 transition hover:bg-cyan-400">
                Log in now
              </Link>
              <Link href="/analyze" className="flex-1 rounded-2xl border border-slate-700 px-4 py-3 text-center font-medium text-white transition hover:border-cyan-400/30 hover:text-cyan-200">
                Analyze games
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
