from django.db import models


class TeamMatchStat(models.Model):
    fixture = models.ForeignKey("fixtures.Fixture", on_delete=models.CASCADE, related_name="stats")
    team = models.ForeignKey("teams.Team", on_delete=models.CASCADE)
    shots = models.PositiveIntegerField(default=0)
    shots_on_target = models.PositiveIntegerField(default=0)
    possession_pct = models.FloatField(null=True)
    xg = models.FloatField(null=True)
    corners = models.PositiveIntegerField(default=0)
    fouls = models.PositiveIntegerField(default=0)
    yellow_cards = models.PositiveIntegerField(default=0)
    red_cards = models.PositiveIntegerField(default=0)

    class Meta:
        unique_together = ("fixture", "team")

    def __str__(self):
        return f"{self.team.name} stats for {self.fixture}"
