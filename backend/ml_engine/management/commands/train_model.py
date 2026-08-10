from django.core.management.base import BaseCommand

from ml_engine.features import build_training_dataframe
from ml_engine.train import train_model


class Command(BaseCommand):
    help = "Train the football outcome model from finished fixtures"

    def add_arguments(self, parser):
        parser.add_argument("--league", default=None)
        parser.add_argument("--since", default=None)

    def handle(self, *args, **options):
        df = build_training_dataframe(league=options["league"], since=options["since"])
        if df.empty:
            self.stdout.write(self.style.WARNING("No finished fixtures available for training"))
            return

        _, score = train_model(df)
        self.stdout.write(self.style.SUCCESS(f"Model trained successfully with accuracy {score:.3f}"))
