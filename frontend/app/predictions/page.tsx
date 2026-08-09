import Link from "next/link";
import { api } from "@/lib/api";

export default async function PredictionsPage() {
  let data: any[] = [];

  try {
    const response = await api.get("/recommendations/top-picks/");
    data = response.data;
  } catch {
    data = [];
  }

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <header className="rounded-3xl border border-slate-800 bg-slate-900/80 p-8 shadow-2xl shadow-black/20">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-300">Slip optimizer</p>
              <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">Betika odds recommendations</h1>
              <p className="mt-3 max-w-2xl text-slate-400">
                Each recommendation is rebuilt from a screenshot slip or copied odds line and compared against live market value, variance, and expected edge.
              </p>
            </div>
            <Link href="/dashboard" className="rounded-2xl border border-slate-700 bg-slate-800 px-4 py-2 text-sm font-medium text-slate-100 transition hover:bg-slate-700">
              View copilot dashboard
            </Link>
          </div>
        </header>

        <section className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/80 shadow-2xl shadow-black/20">
          <div className="border-b border-slate-800 bg-slate-950/70 px-6 py-4">
            <h2 className="text-xl font-semibold text-white">Current recommendations</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-950/70 text-slate-300">
                <tr>
                  <th className="px-6 py-4">Fixture</th>
                  <th className="px-6 py-4">Outcome</th>
                  <th className="px-6 py-4">Model Prob</th>
                  <th className="px-6 py-4">Odds</th>
                  <th className="px-6 py-4">Edge</th>
                  <th className="px-6 py-4">Action</th>
                </tr>
              </thead>
              <tbody>
                {data.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-10 text-center text-slate-400">
                      No picks available yet. The backend may still be loading data.
                    </td>
                  </tr>
                ) : (
                  data.map((row: any) => (
                    <tr key={`${row.fixture_id}-${row.outcome}`} className="border-t border-slate-800 bg-slate-900/60">
                      <td className="px-6 py-4 font-medium text-white">{row.fixture_name ?? `#${row.fixture_id}`}</td>
                      <td className="px-6 py-4">{row.outcome}</td>
                      <td className="px-6 py-4">{(row.model_prob * 100).toFixed(1)}%</td>
                      <td className="px-6 py-4">{row.odds != null ? row.odds : 'N/A'}</td>
                      <td className="px-6 py-4 text-cyan-300">{row.edge != null ? `${(row.edge * 100).toFixed(1)}%` : 'N/A'}</td>
                      <td className="px-6 py-4">
                        <Link href={`/analysis/${row.fixture_id}`} className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-sm font-medium text-cyan-200 transition hover:bg-cyan-500/20">
                          Analyze
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
