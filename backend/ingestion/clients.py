import json
import re
import time
from datetime import datetime, timedelta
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
                f"Football Data API rate limit exceeded: {self.rate_limit} requests per hour. "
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


class OddsClient:
    BASE_URL = "https://api.the-odds-api.com/v4"
    SPORT_KEY_BY_COMPETITION = {
        "PL": "soccer_epl",
    }

    def __init__(self):
        self.api_key = getattr(settings, "ODDS_API_KEY", "")
        self.session = requests.Session()
        self.session.headers.update({"Accept": "application/json"})
        self.session.params.update({"apiKey": self.api_key})

    def _ensure_api_key(self):
        if not self.api_key:
            raise RuntimeError("ODDS_API_KEY must be set to fetch live market odds.")

    def _normalize_team(self, name):
        return re.sub(r"[^a-z0-9]+", "", (name or "").lower())

    def _parse_datetime(self, value):
        if not value:
            return None
        if value.endswith("Z"):
            value = value[:-1] + "+00:00"
        return datetime.fromisoformat(value)

    def _find_matching_fixture(self, event, fixtures):
        event_home = self._normalize_team(event.get("home_team", ""))
        event_away = self._normalize_team(event.get("away_team", ""))
        event_time = self._parse_datetime(event.get("commence_time"))
        if event_time is None:
            return None

        for fixture in fixtures:
            if fixture["home_norm"] != event_home or fixture["away_norm"] != event_away:
                continue
            if abs((fixture["kickoff"] - event_time).total_seconds()) <= 7200:
                return fixture["fixture_id"]
        return None

    def _extract_odds(self, event):
        for bookmaker in event.get("bookmakers", []):
            for market in bookmaker.get("markets", []):
                if market.get("key") != "h2h":
                    continue
                prices = {
                    self._normalize_team(outcome.get("name", "")): outcome.get("price")
                    for outcome in market.get("outcomes", [])
                }
                home = prices.get(self._normalize_team(event.get("home_team", ""))) or prices.get("home")
                draw = prices.get("draw") or prices.get("tie")
                away = prices.get(self._normalize_team(event.get("away_team", ""))) or prices.get("away")
                if home and draw and away:
                    return {"home": home, "draw": draw, "away": away}
        return {}

    def get_odds_for_matches(self, competition_code, matches, regions=("uk",), markets=("h2h",), odds_format="decimal"):
        self._ensure_api_key()

        sport_key = self.SPORT_KEY_BY_COMPETITION.get(competition_code)
        if not sport_key:
            return {}

        params = {
            "oddsFormat": odds_format,
            "regions": ",".join(regions),
            "markets": ",".join(markets),
            "dateFormat": "iso",
        }

        response = self.session.get(f"{self.BASE_URL}/sports/{sport_key}/odds/", params=params, timeout=30)
        response.raise_for_status()
        events = response.json()

        fixtures = []
        for match in matches:
            kickoff = self._parse_datetime(match.get("utcDate"))
            if kickoff is None:
                continue
            fixtures.append(
                {
                    "fixture_id": match["id"],
                    "home_norm": self._normalize_team(match["homeTeam"]["name"]),
                    "away_norm": self._normalize_team(match["awayTeam"]["name"]),
                    "kickoff": kickoff,
                }
            )

        odds_map = {}
        for event in events:
            fixture_id = self._find_matching_fixture(event, fixtures)
            if not fixture_id:
                continue
            odds_map[fixture_id] = self._extract_odds(event)

        return odds_map
