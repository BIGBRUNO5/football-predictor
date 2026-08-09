from predictions.models import Prediction


def implied_probability(decimal_odds):
    return 1 / decimal_odds


def expected_value(model_prob, decimal_odds):
    return (model_prob * decimal_odds) - 1


def rank_predictions(target_odds=None, min_edge=0.03, top_n=20, min_model_prob=0.35):
    qs = Prediction.objects.select_related("fixture__home_team", "fixture__away_team").filter(fixture__status="SCHEDULED")

    ranked = []
    for pred in qs:
        outcomes = [
            ("HOME", pred.home_win_prob, pred.fixture.home_odds),
            ("DRAW", pred.draw_prob, pred.fixture.draw_odds),
            ("AWAY", pred.away_win_prob, pred.fixture.away_odds),
        ]
        for outcome, prob, odds in outcomes:
            if odds is not None:
                if target_odds and not (target_odds[0] <= odds <= target_odds[1]):
                    continue
                edge = prob - implied_probability(odds)
                if edge < min_edge:
                    continue
                ranked.append(
                    {
                        "fixture_id": pred.fixture_id,
                        "fixture_name": f"{pred.fixture.home_team} vs {pred.fixture.away_team}",
                        "outcome": outcome,
                        "model_prob": round(prob, 4),
                        "odds": odds,
                        "edge": round(edge, 4),
                        "expected_value": round(expected_value(prob, odds), 4),
                    }
                )
            elif target_odds is None and prob >= min_model_prob:
                ranked.append(
                    {
                        "fixture_id": pred.fixture_id,
                        "fixture_name": f"{pred.fixture.home_team} vs {pred.fixture.away_team}",
                        "outcome": outcome,
                        "model_prob": round(prob, 4),
                        "odds": None,
                        "edge": None,
                        "expected_value": None,
                    }
                )

    ranked.sort(key=lambda r: (r["edge"] is not None, r["edge"] if r["edge"] is not None else r["model_prob"]), reverse=True)
    return ranked[:top_n]
