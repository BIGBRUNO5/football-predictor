from django.db import models


class Team(models.Model):
    name = models.CharField(max_length=100)
    short_code = models.CharField(max_length=10, unique=True)
    country = models.CharField(max_length=100)
    league = models.CharField(max_length=100)
    external_id = models.CharField(max_length=50, unique=True)
    logo_url = models.URLField(blank=True)

    def __str__(self):
        return self.name
