from django.contrib import admin

from .models import Prediction, PredictionFeatureSnapshot


@admin.register(Prediction)
class PredictionAdmin(admin.ModelAdmin):
    list_display = ("fixture", "model_version", "confidence", "created_at")
    search_fields = ("fixture__external_id", "model_version")


@admin.register(PredictionFeatureSnapshot)
class PredictionFeatureSnapshotAdmin(admin.ModelAdmin):
    list_display = ("prediction", "payload")
