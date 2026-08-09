from django.contrib import admin

from .models import SyncLog


@admin.register(SyncLog)
class SyncLogAdmin(admin.ModelAdmin):
    list_display = ("competition", "status", "started_at", "records_created", "records_updated")
    list_filter = ("status", "competition")
