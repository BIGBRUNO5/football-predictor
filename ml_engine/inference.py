import joblib
from pathlib import Path

from ml_engine.features import build_training_dataframe


def _load_model():
    artifact_path = Path(__file__).resolve().parent / "artifacts" / "match_outcome_v1.joblib"
    return joblib.load(artifact_path)


_model = _load_model()


def build_features_for_fixture(fixture):
    return {
        "home_team": fixture.home_team_id,
        "away_team": fixture.away_team_id,
        "home_recent_form": 0.0,
        "away_recent_form": 0.0,
        "home_goals_avg": 0.0,
        "away_goals_avg": 0.0,
        "h2h_home_win_rate": 0.0,
    }


def predict_fixture(fixture):
    features = build_features_for_fixture(fixture)
    probs = _model.predict_proba([features])[0]
    return {
        "home_win_prob": float(probs[0]),
        "draw_prob": float(probs[1]),
        "away_win_prob": float(probs[2]),
    }
