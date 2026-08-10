import joblib
from pathlib import Path

from ml_engine.features import head_to_head_rate, recent_form, rolling_goals_avg


def _load_model():
    artifact_path = Path(__file__).resolve().parent / "artifacts" / "match_outcome_v1.joblib"
    if artifact_path.exists():
        try:
            return joblib.load(artifact_path)
        except Exception:
            return None
    return None


_model = _load_model()


def build_features_for_fixture(fixture):
    return {
        "home_team": fixture.home_team_id,
        "away_team": fixture.away_team_id,
        "home_recent_form": recent_form(fixture.home_team, before=fixture.kickoff),
        "away_recent_form": recent_form(fixture.away_team, before=fixture.kickoff),
        "home_goals_avg": rolling_goals_avg(fixture.home_team, before=fixture.kickoff),
        "away_goals_avg": rolling_goals_avg(fixture.away_team, before=fixture.kickoff),
        "h2h_home_win_rate": head_to_head_rate(fixture.home_team, fixture.away_team, before=fixture.kickoff),
    }


def _normalize_odds_probabilities(fixture):
    if fixture.home_odds and fixture.draw_odds and fixture.away_odds:
        implied = [1 / fixture.home_odds, 1 / fixture.draw_odds, 1 / fixture.away_odds]
        total = sum(implied)
        if total > 0:
            return [float(value / total) for value in implied]
    return [1 / 3, 1 / 3, 1 / 3]


def _normalize_heuristic_probabilities(fixture):
    features = build_features_for_fixture(fixture)
    home_form = features["home_recent_form"]
    away_form = features["away_recent_form"]
    home_goals = features["home_goals_avg"]
    away_goals = features["away_goals_avg"]
    h2h = features["h2h_home_win_rate"]

    home_bias = 0.1 + (home_form - away_form) * 0.1 + (home_goals - away_goals) * 0.05 + (h2h - 0.5) * 0.2
    away_bias = -0.05 - (home_form - away_form) * 0.05 - (home_goals - away_goals) * 0.02 - (h2h - 0.5) * 0.1
    base = [0.33 + home_bias, 0.33 - home_bias - away_bias, 0.33 + away_bias]
    total = sum(max(x, 0.02) for x in base)
    normalized = [float(max(x, 0.02) / total) for x in base]
    return normalized


def predict_fixture(fixture):
    features = build_features_for_fixture(fixture)
    if _model is not None:
        probs = _model.predict_proba([features])[0]
        model_version = "xgb-fallback"
    else:
        heuristic = _normalize_heuristic_probabilities(fixture)
        if fixture.home_odds and fixture.draw_odds and fixture.away_odds:
            market = _normalize_odds_probabilities(fixture)
            probs = [float((heuristic[i] + market[i]) / 2) for i in range(3)]
            model_version = "heuristic-market-fallback"
        else:
            probs = heuristic
            model_version = "heuristic-fallback"

    confidence = float(max(probs) - min(probs))
    return {
        "model_version": model_version,
        "home_win_prob": float(probs[0]),
        "draw_prob": float(probs[1]),
        "away_win_prob": float(probs[2]),
        "confidence": confidence,
    }
