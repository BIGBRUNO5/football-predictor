from celery import shared_task
from django.core.management import call_command


@shared_task
def train_model_task():
    call_command("train_model")
