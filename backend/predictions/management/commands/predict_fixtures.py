from django.core.management.base import BaseCommand
from django.db import transaction

from fixtures.models import Fixture
from ml_engine.inference import predict_fixture
from predictions.models import Prediction


class Command(BaseCommand):
    help = "Generate predictions for upcoming fixtures"

    def add_arguments(self, parser):
        parser.add_argument("--league", default=None)
        parser.add_argument("--status", default="SCHEDULED")
        parser.add_argument("--limit", type=int, default=100)

    def handle(self, *args, **options):
        fixtures = Fixture.objects.filter(status=options["status"])
        if options["league"]:
            fixtures = fixtures.filter(league=options["league"])

        fixtures = fixtures.order_by("kickoff")[: options["limit"]]
        if not fixtures.exists():
            self.stdout.write(self.style.WARNING("No fixtures found for prediction generation."))
            return

        created = 0
        updated = 0
        with transaction.atomic():
            for fixture in fixtures:
                prediction_data = predict_fixture(fixture)
                obj, created_flag = Prediction.objects.update_or_create(
                    fixture=fixture,
                    defaults={
                        "model_version": prediction_data["model_version"],
                        "home_win_prob": prediction_data["home_win_prob"],
                        "draw_prob": prediction_data["draw_prob"],
                        "away_win_prob": prediction_data["away_win_prob"],
                        "confidence": prediction_data["confidence"],
                    },
                )
                if created_flag:
                    created += 1
                else:
                    updated += 1

        self.stdout.write(self.style.SUCCESS(
            f"Generated predictions for {len(fixtures)} fixtures (created={created}, updated={updated})."
        ))
