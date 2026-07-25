from django.db import models


class SyncLog(models.Model):
    source = models.CharField(max_length=50, default='football-data')
    competition = models.CharField(max_length=20)
    started_at = models.DateTimeField(auto_now_add=True)
    finished_at = models.DateTimeField(null=True, blank=True)
    records_created = models.PositiveIntegerField(default=0)
    records_updated = models.PositiveIntegerField(default=0)
    status = models.CharField(max_length=20, default='RUNNING')

    def __str__(self):
        return f"{self.competition} sync"
