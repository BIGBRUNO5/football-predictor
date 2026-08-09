from django.contrib import admin

from .models import TeamMatchStat


@admin.register(TeamMatchStat)
class TeamMatchStatAdmin(admin.ModelAdmin):
    list_display = ("fixture", "team", "shots", "shots_on_target", "xg")
    list_filter = ("fixture__status",)
    search_fields = ("team__name", "fixture__external_id")
