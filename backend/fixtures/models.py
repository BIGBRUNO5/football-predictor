from django.db import models


class Fixture(models.Model):
    STATUS_CHOICES = [
        ("SCHEDULED", "Scheduled"),
        ("LIVE", "Live"),
        ("FINISHED", "Finished"),
        ("POSTPONED", "Postponed"),
    ]

    external_id = models.CharField(max_length=50, unique=True)
    home_team = models.ForeignKey("teams.Team", related_name="home_fixtures", on_delete=models.CASCADE)
    away_team = models.ForeignKey("teams.Team", related_name="away_fixtures", on_delete=models.CASCADE)
    league = models.CharField(max_length=100)
    season = models.CharField(max_length=20)
    kickoff = models.DateTimeField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="SCHEDULED")
    home_score = models.PositiveIntegerField(null=True, blank=True)
    away_score = models.PositiveIntegerField(null=True, blank=True)
    home_odds = models.FloatField(null=True, blank=True)
    draw_odds = models.FloatField(null=True, blank=True)
    away_odds = models.FloatField(null=True, blank=True)

    class Meta:
        indexes = [
            models.Index(fields=["kickoff"]),
            models.Index(fields=["status"]),
        ]

    def __str__(self):
        return f"{self.home_team} vs {self.away_team}"
