'use client';

import { useEffect, useMemo, useState } from 'react';
import { api } from '../../lib/api';
import { buildInsights, calculateSlipMetrics } from '../../lib/slip';

type Recommendation = {
  fixture_id: number;
  fixture_name: string;
  outcome: string;
  model_prob: number;
  odds: number | null;
  edge: number | null;
  expected_value: number | null;
};

const initialGames = [
  { name: 'Arsenal vs Chelsea', selected: true, pick: 'GG', odds: '1.78', confidence: 'High' },
  { name: 'Inter vs Napoli', selected: true, pick: 'Draw', odds: '3.30', confidence: 'Medium' },
  { name: 'Real Madrid vs Sevilla', selected: false, pick: 'Over 2.5', odds: '1.92', confidence: 'Medium' },
];

export default function DashboardClient() {
  const [showFullAnalysis, setShowFullAnalysis] = useState(false);
  const [selectedFixtureId, setSelectedFixtureId] = useState<number | null>(null);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [selectedPicks, setSelectedPicks] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await api.get('/recommendations/top-picks/');
        setRecommendations(response.data);
        if (response.data.length > 0) {
          setSelectedFixtureId(response.data[0].fixture_id);
        }
      } catch (error) {
        console.error('Failed to load recommendations', error);
        setError('We could not load the latest recommendations right now. Please try again shortly.');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const selectedRecommendation = useMemo(() => {
    return recommendations.find((item) => item.fixture_id === selectedFixtureId) ?? recommendations[0] ?? null;
  }, [recommendations, selectedFixtureId]);

  const selectedRecommendationData = useMemo(() => {
    return recommendations.filter((item) => selectedPicks.includes(item.fixture_id));
  }, [recommendations, selectedPicks]);

  const slipMetrics = useMemo(() => {
    return calculateSlipMetrics(
      selectedRecommendationData.map((item) => ({
        odds: item.odds,
        edge: item.edge,
      })),
      10,
    );
  }, [selectedRecommendationData]);

  const insights = useMemo(() => buildInsights(recommendations), [recommendations]);

  const togglePick = (fixtureId: number) => {
    setSelectedPicks((current) => {
      const next = current.includes(fixtureId) ? current.filter((id) => id !== fixtureId) : [...current, fixtureId];
      if (typeof window !== 'undefined') {
        window.localStorage.setItem('football-predictor-selected-picks', JSON.stringify(next));
      }
      return next;
    });
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const persisted = window.localStorage.getItem('football-predictor-selected-picks');
    if (persisted) {
      try {
        const parsed = JSON.parse(persisted);
        if (Array.isArray(parsed)) {
          setSelectedPicks(parsed);
        }
      } catch {
        // ignore invalid stored data
      }
    }
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <header className="rounded-[32px] border border-slate-800 bg-slate-900/80 p-8 shadow-2xl shadow-black/20">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-violet-500 text-xl font-semibold text-slate-950">
                K
              </div>
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-300">Premium dashboard</p>
                <h1 className="mt-1 text-3xl font-semibold sm:text-4xl">Welcome back, Kevo</h1>
                <p className="mt-2 max-w-2xl text-slate-400">
                  Your daily picks are ready. Review the cards below, see why each outcome was chosen, and open the deeper analysis view whenever you want.
                </p>
              </div>
            </div>
            <div className="rounded-2xl border border-cyan-400/20 bg-cyan-500/10 px-4 py-3 text-sm text-cyan-100">
              <div className="font-medium">Profile status</div>
              <div className="mt-1 text-cyan-200">Balanced risk • 3 winning streak</div>
            </div>
          </div>
        </header>

        <section className="grid gap-4 md:grid-cols-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
            <p className="text-sm text-slate-400">Signed in</p>
            <p className="mt-3 text-3xl font-semibold text-white">Active</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
            <p className="text-sm text-slate-400">Today’s picks</p>
            <p className="mt-3 text-3xl font-semibold text-white">{loading ? '…' : recommendations.length}</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
            <p className="text-sm text-slate-400">Best edge</p>
            <p className="mt-3 text-3xl font-semibold text-white">{recommendations[0] && recommendations[0].edge != null ? `+${recommendations[0].edge.toFixed(2)}` : '—'}</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
            <p className="text-sm text-slate-400">Risk mode</p>
            <p className="mt-3 text-3xl font-semibold text-white">Balanced</p>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-[28px] border border-slate-800 bg-slate-900/80 p-6 shadow-2xl shadow-black/20">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-cyan-300">Today’s picks</p>
                <h2 className="text-xl font-semibold text-white">Your curated shortlist</h2>
              </div>
              <button
                onClick={() => setShowFullAnalysis((open) => !open)}
                className="rounded-2xl border border-cyan-400/30 bg-cyan-500/10 px-4 py-2 font-medium text-cyan-200 transition hover:bg-cyan-500/20"
              >
                {showFullAnalysis ? 'Hide full analysis' : 'Open full analysis'}
              </button>
            </div>

            <div className="mt-5 overflow-hidden rounded-2xl border border-slate-800">
              <table className="min-w-full divide-y divide-slate-800 text-left text-sm">
                <thead className="bg-slate-950/70 text-slate-400">
                  <tr>
                    <th className="px-4 py-3 font-medium">Fixture</th>
                    <th className="px-4 py-3 font-medium">Outcome</th>
                    <th className="px-4 py-3 font-medium">Odds</th>
                    <th className="px-4 py-3 font-medium">Edge</th>
                    <th className="px-4 py-3 font-medium">EV</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 bg-slate-900/70 text-slate-200">
                  {loading ? (
                    <tr>
                      <td colSpan={5} className="px-4 py-6 text-center text-slate-400">Loading recommendations…</td>
                    </tr>
                  ) : error ? (
                    <tr>
                      <td colSpan={5} className="px-4 py-6 text-center text-amber-300">{error}</td>
                    </tr>
                  ) : recommendations.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-4 py-6 text-center text-slate-400">No recommendations available right now.</td>
                    </tr>
                  ) : recommendations.map((item) => (
                    <tr
                      key={item.fixture_id}
                      className={`cursor-pointer hover:bg-slate-800/70 ${selectedFixtureId === item.fixture_id ? 'bg-slate-800/70' : ''}`}
                      onClick={() => setSelectedFixtureId(item.fixture_id)}
                    >
                      <td className="px-4 py-3 font-medium text-white">{item.fixture_name}</td>
                      <td className="px-4 py-3">{item.outcome}</td>
                      <td className="px-4 py-3">{item.odds ? item.odds.toFixed(2) : 'N/A'}</td>
                      <td className="px-4 py-3 text-cyan-300">{item.edge !== null && item.edge !== undefined ? `+${item.edge.toFixed(2)}` : 'N/A'}</td>
                      <td className="px-4 py-3">{item.expected_value !== null && item.expected_value !== undefined ? item.expected_value.toFixed(2) : 'N/A'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-5 grid gap-3 md:grid-cols-3">
              {insights.map((insight) => (
                <div key={insight.title} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                  <p className="text-sm text-slate-400">{insight.title}</p>
                  <p className="mt-2 text-xl font-semibold text-white">{insight.value}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{insight.detail}</p>
                </div>
              ))}
            </div>

            {showFullAnalysis && selectedRecommendation && (
              <div className="mt-5 rounded-[24px] border border-cyan-400/20 bg-cyan-500/10 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-cyan-200">Full analysis view</p>
                    <h3 className="mt-1 text-lg font-semibold text-white">{selectedRecommendation.outcome} • Fixture #{selectedRecommendation.fixture_id}</h3>
                  </div>
                  <span className="rounded-full border border-cyan-400/30 px-3 py-1 text-sm text-cyan-100">Live view</span>
                </div>

                <div className="mt-4 grid gap-3 md:grid-cols-3">
                  <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                    <p className="text-sm text-slate-400">Model probability</p>
                    <p className="mt-1 text-xl font-semibold text-white">{(selectedRecommendation.model_prob * 100).toFixed(1)}%</p>
                  </div>
                  <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                    <p className="text-sm text-slate-400">Book odds</p>
                    <p className="mt-1 text-xl font-semibold text-white">
                      {selectedRecommendation.odds != null ? selectedRecommendation.odds.toFixed(2) : 'N/A'}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                    <p className="text-sm text-slate-400">Expected value</p>
                    <p className="mt-1 text-xl font-semibold text-white">
                      {selectedRecommendation.expected_value != null ? selectedRecommendation.expected_value.toFixed(2) : 'N/A'}
                    </p>
                  </div>
                </div>

                <div className="mt-4 rounded-2xl border border-slate-800 bg-slate-950/70 p-4 text-sm leading-6 text-slate-300">
                  {selectedRecommendation.fixture_name} looks attractive because the model probability sits above the market-implied probability. That gap creates a positive edge and makes it a better candidate for a selective slip than a rushed accumulator leg.
                </div>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="rounded-[28px] border border-slate-800 bg-slate-900/80 p-6 shadow-2xl shadow-black/20">
              <p className="text-sm text-cyan-300">Smart slip builder</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Build a single slip</h2>

              <div className="mt-5 rounded-[24px] border border-cyan-400/20 bg-cyan-500/10 p-5">
                <p className="text-sm text-cyan-200">Slip snapshot</p>
                <p className="mt-2 text-3xl font-semibold text-white">{slipMetrics.selectionCount} picks • {slipMetrics.combinedOdds.toFixed(2)}x</p>
                <p className="mt-3 text-sm leading-6 text-slate-200">
                  Projected payout: {slipMetrics.projectedPayout.toFixed(2)} from a 10 unit stake. Risk: {slipMetrics.riskLevel} • Variance: {slipMetrics.varianceLevel}.
                </p>
              </div>

              <div className="mt-5 space-y-3">
                {recommendations.slice(0, 4).map((item) => {
                  const active = selectedPicks.includes(item.fixture_id);
                  return (
                    <button
                      key={item.fixture_id}
                      onClick={() => togglePick(item.fixture_id)}
                      className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left transition ${active ? 'border-cyan-400/40 bg-cyan-500/10 text-white' : 'border-slate-800 bg-slate-950/70 text-slate-300'}`}
                    >
                      <div>
                        <p className="font-medium">{item.fixture_name}</p>
                        <p className="mt-1 text-sm text-slate-400">{item.outcome} • {item.odds != null ? `${item.odds.toFixed(2)} odds` : 'No market odds'}</p>
                      </div>
                      <span className="text-sm text-cyan-300">{active ? 'Selected' : 'Add'}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-[28px] border border-slate-800 bg-slate-900/80 p-6 shadow-2xl shadow-black/20">
              <p className="text-sm text-cyan-300">Why this outcome?</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Reasoning behind the recommendation</h2>

              <div className="mt-5 rounded-[24px] border border-cyan-400/20 bg-cyan-500/10 p-5">
                <p className="text-sm text-cyan-200">Current recommendation</p>
                <p className="mt-2 text-3xl font-semibold text-white">
                  {selectedRecommendation
                    ? `${selectedRecommendation.outcome} • ${selectedRecommendation.odds != null ? selectedRecommendation.odds.toFixed(2) : 'No market odds'}`
                    : 'Waiting for data'}
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-200">
                  {selectedRecommendation
                    ? selectedRecommendation.edge != null
                      ? `The model estimates a ${selectedRecommendation.model_prob.toFixed(2)} probability with a ${selectedRecommendation.edge.toFixed(2)} edge over the market.`
                      : `The model estimates a ${selectedRecommendation.model_prob.toFixed(2)} probability with live odds unavailable.`
                    : 'The recommendation panel will populate once the backend returns the latest picks.'}
                </p>
              </div>

              <ul className="mt-5 space-y-3 text-sm text-slate-300">
                <li className="rounded-2xl border border-slate-800 bg-slate-950/70 px-4 py-3">Recent attacking statistics are trending upward across the selected fixtures.</li>
                <li className="rounded-2xl border border-slate-800 bg-slate-950/70 px-4 py-3">The market price is slightly softer than the underlying probability, creating a value edge.</li>
                <li className="rounded-2xl border border-slate-800 bg-slate-950/70 px-4 py-3">The combination still gives you exposure to upside without overloading the slip with high-risk picks.</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
