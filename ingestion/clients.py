import requests
from django.conf import settings


class FootballDataClient:
    BASE_URL = "https://api.football-data.org/v4"

    def __init__(self):
        self.session = requests.Session()
        self.session.headers.update({"X-Auth-Token": settings.FOOTBALL_API_KEY})

    def get_fixtures(self, competition_code, date_from, date_to):
        resp = self.session.get(
            f"{self.BASE_URL}/competitions/{competition_code}/matches",
            params={"dateFrom": date_from, "dateTo": date_to},
        )
        resp.raise_for_status()
        return resp.json()
