from datetime import datetime, timedelta

from django.core.management.base import BaseCommand

from ingestion.services import sync_fixtures


class Command(BaseCommand):
    help = "Sync fixtures from Football Data API into local Django models"

    def add_arguments(self, parser):
        parser.add_argument("--competition", default="PL")
        parser.add_argument("--from", dest="date_from")
        parser.add_argument("--to", dest="date_to")

    def handle(self, *args, **opts):
        if not opts["date_from"] or not opts["date_to"]:
            today = datetime.utcnow().date()
            opts["date_from"] = opts["date_from"] or (today - timedelta(days=60)).isoformat()
            opts["date_to"] = opts["date_to"] or (today + timedelta(days=7)).isoformat()

        synced = sync_fixtures(opts["competition"], opts["date_from"], opts["date_to"])
        self.stdout.write(self.style.SUCCESS(f"Synced {synced} fixtures"))

    def _find_fallback_range(self, client, competition, original_from, original_to):
        data = client.get_fixtures(competition, original_from, original_to)
        if not data.get("matches") and data.get("resultSet"):
            first = data["resultSet"].get("first")
            last = data["resultSet"].get("last")
            if first and last:
                first_date = datetime.fromisoformat(first).date()
                last_date = datetime.fromisoformat(last).date()
                return first, min(first_date + timedelta(days=7), last_date).isoformat()
        return None
