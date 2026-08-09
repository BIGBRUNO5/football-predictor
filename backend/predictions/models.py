from django.db import models


class Prediction(models.Model):
    fixture = models.OneToOneField("fixtures.Fixture", on_delete=models.CASCADE, related_name="prediction")
    model_version = models.CharField(max_length=50)
    home_win_prob = models.FloatField()
    draw_prob = models.FloatField()
    away_win_prob = models.FloatField()
    predicted_home_goals = models.FloatField(null=True)
    predicted_away_goals = models.FloatField(null=True)
    confidence = models.FloatField(null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Prediction for {self.fixture}"


class PredictionFeatureSnapshot(models.Model):
    """Stores the exact feature vector used, for reproducibility/debugging."""
    prediction = models.OneToOneField(Prediction, on_delete=models.CASCADE, related_name="features")
    payload = models.JSONField()

    def __str__(self):
        return f"Features for {self.prediction}"
