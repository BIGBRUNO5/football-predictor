from celery import shared_task
from django.core.management import call_command


@shared_task
def sync_daily_fixtures():
    call_command("sync_fixtures", competition="PL", date_from="2024-08-01", date_to="2025-05-31")
