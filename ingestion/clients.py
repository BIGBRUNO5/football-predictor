import json
import time
from pathlib import Path

import requests
from django.conf import settings


class FootballDataRateLimitError(RuntimeError):
    pass


class FootballDataClient:
    BASE_URL = "https://api.football-data.org/v4"
    RATE_FILE = Path(__file__).resolve().parents[1] / ".football_data_rate_limit.json"

    def __init__(self):
        self._ensure_api_key()
        self.session = requests.Session()
        self.session.headers.update({"X-Auth-Token": settings.FOOTBALL_API_KEY})
        self.rate_limit = getattr(settings, "FOOTBALL_DATA_RATE_LIMIT", 10)
        self.rate_window_seconds = getattr(settings, "FOOTBALL_DATA_RATE_WINDOW_SECONDS", 3600)

    def _ensure_api_key(self):
        if not settings.FOOTBALL_API_KEY:
            raise RuntimeError(
                "FOOTBALL_API_KEY must be set in your environment or .env file."
            )

    def _check_rate_limit(self):
        now = time.time()
        if self.RATE_FILE.exists():
            try:
                with self.RATE_FILE.open("r", encoding="utf-8") as fh:
                    timestamps = json.load(fh)
            except (json.JSONDecodeError, OSError):
                timestamps = []
        else:
            timestamps = []

        window_start = now - self.rate_window_seconds
        timestamps = [t for t in timestamps if t >= window_start]

        if len(timestamps) >= self.rate_limit:
            raise FootballDataRateLimitError(
                f"Football Data API rate limit exceeded: {self.RATE_LIMIT} requests per hour. "
                "Wait before making another request."
            )

        timestamps.append(now)
        try:
            with self.RATE_FILE.open("w", encoding="utf-8") as fh:
                json.dump(timestamps, fh)
        except OSError:
            pass

    def get_fixtures(
        self,
        competition_code,
        date_from,
        date_to,
        unfold_lineups=False,
        unfold_bookings=False,
        unfold_subs=False,
        unfold_goals=False,
    ):
        self._check_rate_limit()

        headers = {}
        if unfold_lineups:
            headers["X-Unfold-Lineups"] = "true"
        if unfold_bookings:
            headers["X-Unfold-Bookings"] = "true"
        if unfold_subs:
            headers["X-Unfold-Subs"] = "true"
        if unfold_goals:
            headers["X-Unfold-Goals"] = "true"

        resp = self.session.get(
            f"{self.BASE_URL}/competitions/{competition_code}/matches",
            params={"dateFrom": date_from, "dateTo": date_to},
            headers=headers,
        )
        resp.raise_for_status()
        return resp.json()
