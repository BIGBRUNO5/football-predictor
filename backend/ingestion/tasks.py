from datetime import datetime, timedelta

from celery import shared_task
from django.core.management import call_command


@shared_task
def sync_daily_fixtures():
    today = datetime.utcnow().date()
    window_end = today + timedelta(days=7)
    call_command(
        "sync_fixtures",
        competition="PL",
        date_from=today.isoformat(),
        date_to=window_end.isoformat(),
    )
