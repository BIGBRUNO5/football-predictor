from django.contrib import admin

from .models import Fixture


@admin.register(Fixture)
class FixtureAdmin(admin.ModelAdmin):
    list_display = ("external_id", "home_team", "away_team", "kickoff", "status")
    list_filter = ("status", "league", "season")
    search_fields = ("external_id", "home_team__name", "away_team__name")
