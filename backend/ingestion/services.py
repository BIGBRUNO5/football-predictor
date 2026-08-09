import json
from datetime import datetime, timedelta
from pathlib import Path

from fixtures.models import Fixture
from ingestion.clients import FootballDataClient, OddsClient
from teams.models import Team


def sync_fixtures(competition="PL", date_from=None, date_to=None):
    if not date_from or not date_to:
        today = datetime.utcnow().date()
        date_from = date_from or (today - timedelta(days=30)).isoformat()
        date_to = date_to or (today + timedelta(days=7)).isoformat()

    client = FootballDataClient()
    data = client.get_fixtures(competition, date_from, date_to)

    if not data.get("matches"):
        first_match_date = None
        last_match_date = None
        if data.get("resultSet"):
            first_match_date = data["resultSet"].get("first")
            last_match_date = data["resultSet"].get("last")

        if first_match_date and last_match_date:
            fallback_to = datetime.fromisoformat(first_match_date).date() + timedelta(days=7)
            date_from = first_match_date
            date_to = min(fallback_to, datetime.fromisoformat(last_match_date).date()).isoformat()
            data = client.get_fixtures(competition, date_from, date_to)
        else:
            fallback_from = datetime.fromisoformat(date_from).date() - timedelta(days=60)
            fallback_to = datetime.fromisoformat(date_to).date() + timedelta(days=120)
            data = client.get_fixtures(competition, fallback_from.isoformat(), fallback_to.isoformat())

    odds_map = {}
    try:
        odds_map = OddsClient().get_odds_for_matches(competition, data.get("matches", []))
    except RuntimeError:
        odds_map = {}
    except Exception:
        odds_map = {}

    synced = 0
    for match in data.get("matches", []):
        market_odds = odds_map.get(match["id"], {})
        source_odds = match.get("odds", {}) or {}
        odds = {**source_odds, **market_odds}

        home, _ = Team.objects.get_or_create(
            external_id=match["homeTeam"]["id"],
            defaults={
                "name": match["homeTeam"]["name"],
                "short_code": match["homeTeam"].get("tla") or "N/A",
                "country": "",
                "league": competition,
            },
        )
        away, _ = Team.objects.get_or_create(
            external_id=match["awayTeam"]["id"],
            defaults={
                "name": match["awayTeam"]["name"],
                "short_code": match["awayTeam"].get("tla") or "N/A",
                "country": "",
                "league": competition,
            },
        )

        Fixture.objects.update_or_create(
            external_id=match["id"],
            defaults={
                "home_team": home,
                "away_team": away,
                "league": competition,
                "season": str(match["season"]["startDate"][:4]),
                "kickoff": match["utcDate"],
                "status": match["status"],
                "home_score": match.get("score", {}).get("fullTime", {}).get("home"),
                "away_score": match.get("score", {}).get("fullTime", {}).get("away"),
                "home_odds": odds.get("home"),
                "draw_odds": odds.get("draw"),
                "away_odds": odds.get("away"),
            },
        )
        synced += 1

    return synced
