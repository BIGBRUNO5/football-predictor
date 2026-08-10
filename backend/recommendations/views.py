import logging

from rest_framework.response import Response
from rest_framework.views import APIView

from ingestion.services import sync_fixtures
from ml_engine.inference import predict_fixture
from predictions.models import Prediction
from .engine import rank_predictions

logger = logging.getLogger(__name__)


class TopPicksView(APIView):
    def get(self, request):
        min_odds = request.query_params.get("min_odds")
        max_odds = request.query_params.get("max_odds")
        target = (float(min_odds), float(max_odds)) if min_odds and max_odds else None

        try:
            sync_fixtures("PL")
        except RuntimeError as exc:
            logger.warning("Live fixture sync skipped: %s", exc)
        except Exception as exc:
            logger.exception("Unexpected error during live fixture sync")

        from fixtures.models import Fixture

        scheduled_fixtures = Fixture.objects.filter(status="SCHEDULED").order_by("kickoff")
        for fixture in scheduled_fixtures:
            data = predict_fixture(fixture)
            Prediction.objects.update_or_create(
                fixture=fixture,
                defaults={
                    "model_version": data["model_version"],
                    "home_win_prob": data["home_win_prob"],
                    "draw_prob": data["draw_prob"],
                    "away_win_prob": data["away_win_prob"],
                    "confidence": data["confidence"],
                },
            )

        results = rank_predictions(target_odds=target)
        return Response(results)
