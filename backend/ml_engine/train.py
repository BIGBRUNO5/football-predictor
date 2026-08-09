from pathlib import Path

import joblib
from sklearn.model_selection import train_test_split
from xgboost import XGBClassifier


def train_model(df):
    X = df.drop(columns=["fixture_id", "result"])
    y = df["result"]
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    model = XGBClassifier(objective="multi:softprob", num_class=3, eval_metric="mlogloss")
    model.fit(X_train, y_train)

    artifact_dir = Path(__file__).resolve().parent / "artifacts"
    artifact_dir.mkdir(parents=True, exist_ok=True)
    artifact_path = artifact_dir / "match_outcome_v1.joblib"
    joblib.dump(model, artifact_path)
    return model, model.score(X_test, y_test)
