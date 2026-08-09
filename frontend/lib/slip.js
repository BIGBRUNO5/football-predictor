export function calculateSlipMetrics(selections, stake = 10) {
  if (!selections.length) {
    return {
      selectionCount: 0,
      combinedOdds: 1,
      projectedPayout: stake,
      riskLevel: 'Low',
      varianceLevel: 'Low',
      averageEdge: 0,
      confidenceLabel: 'No picks selected',
    };
  }

  const validOdds = selections.map((selection) => (typeof selection.odds === 'number' && selection.odds > 0 ? selection.odds : 1));
  const combinedOdds = validOdds.reduce((total, odds) => total * odds, 1);

  const validEdges = selections
    .map((selection) => (typeof selection.edge === 'number' ? selection.edge : 0))
    .filter((edge) => !Number.isNaN(edge));
  const averageEdge = validEdges.length ? validEdges.reduce((total, edge) => total + edge, 0) / validEdges.length : 0;
  const projectedPayout = combinedOdds * stake;

  let riskLevel = 'Low';
  let varianceLevel = 'Low';
  if (selections.length >= 3 || averageEdge < 0.04) {
    riskLevel = 'High';
    varianceLevel = 'High';
  } else if (selections.length >= 2 || averageEdge < 0.06) {
    riskLevel = 'Medium';
    varianceLevel = 'Medium';
  }

  const confidenceLabel = averageEdge > 0.06 ? 'High confidence' : averageEdge > 0.04 ? 'Balanced' : 'Needs caution';

  return {
    selectionCount: selections.length,
    combinedOdds,
    projectedPayout,
    riskLevel,
    varianceLevel,
    averageEdge,
    confidenceLabel,
  };
}

export function buildInsights(recommendations) {
  const sortedByEdge = [...recommendations]
    .filter((item) => typeof item.edge === 'number')
    .sort((a, b) => b.edge - a.edge);
  const sortedByOdds = [...recommendations]
    .filter((item) => typeof item.odds === 'number')
    .sort((a, b) => b.odds - a.odds);

  return [
    {
      title: 'Today’s edge',
      value: sortedByEdge[0] ? `${(sortedByEdge[0].edge * 100).toFixed(1)}%` : '0%',
      detail: sortedByEdge[0]
        ? `${sortedByEdge[0].fixture_name} offers the strongest edge in the current set.`
        : 'No edge data available yet.',
    },
    {
      title: 'Market movers',
      value: sortedByOdds[0] ? `${sortedByOdds[0].odds.toFixed(2)} odds` : '—',
      detail: sortedByOdds[0]
        ? `This market is trending well for ${sortedByOdds[0].outcome.toLowerCase()} outcomes.`
        : 'No market mover available yet.',
    },
    {
      title: 'High-confidence bets',
      value: recommendations[0] ? `${(recommendations[0].model_prob * 100).toFixed(0)}%` : '—',
      detail: recommendations[0]
        ? `${recommendations[0].fixture_name} carries the strongest model probability in the active list.`
        : 'No confidence data yet.',
    },
  ];
}
