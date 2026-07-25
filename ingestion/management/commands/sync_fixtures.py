from django.core.management.base import BaseCommand

from fixtures.models import Fixture
from ingestion.clients import FootballDataClient
from teams.models import Team


class Command(BaseCommand):
    help = "Sync fixtures from Football Data API into local Django models"

    def add_arguments(self, parser):
        parser.add_argument("--competition", default="PL")
        parser.add_argument("--from", dest="date_from")
        parser.add_argument("--to", dest="date_to")

    def handle(self, *args, **opts):
        client = FootballDataClient()
        data = client.get_fixtures(opts["competition"], opts["date_from"], opts["date_to"])

        for match in data.get("matches", []):
            home, _ = Team.objects.get_or_create(
                external_id=match["homeTeam"]["id"],
                defaults={
                    "name": match["homeTeam"]["name"],
                    "short_code": match["homeTeam"].get("tla") or "N/A",
                    "country": "",
                    "league": opts["competition"],
                },
            )
            away, _ = Team.objects.get_or_create(
                external_id=match["awayTeam"]["id"],
                defaults={
                    "name": match["awayTeam"]["name"],
                    "short_code": match["awayTeam"].get("tla") or "N/A",
                    "country": "",
                    "league": opts["competition"],
                },
            )
            Fixture.objects.update_or_create(
                external_id=match["id"],
                defaults={
                    "home_team": home,
                    "away_team": away,
                    "league": opts["competition"],
                    "season": str(match["season"]["startDate"][:4]),
                    "kickoff": match["utcDate"],
                    "status": match["status"],
                    "home_score": match.get("score", {}).get("fullTime", {}).get("home"),
                    "away_score": match.get("score", {}).get("fullTime", {}).get("away"),
                },
            )

        self.stdout.write(self.style.SUCCESS(f"Synced {len(data.get('matches', []))} fixtures"))
