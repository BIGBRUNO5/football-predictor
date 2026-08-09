from django.db.models import Q
from django.utils import timezone

from fixtures.models import Fixture


def _team_recent_fixtures(team, before=None, window=5):
    qs = Fixture.objects.filter(status="FINISHED")
    if before is not None:
        qs = qs.filter(kickoff__lt=before)
    else:
        qs = qs.filter(kickoff__lt=timezone.now())
    qs = qs.filter(Q(home_team=team) | Q(away_team=team)).order_by("-kickoff")[:window]
    return list(qs)


def _team_points(team, fixture):
    if fixture.home_team_id == team.id:
        if fixture.home_score is None or fixture.away_score is None:
            return 0
        if fixture.home_score > fixture.away_score:
            return 3
        if fixture.home_score < fixture.away_score:
            return 0
        return 1

    if fixture.away_team_id == team.id:
        if fixture.home_score is None or fixture.away_score is None:
            return 0
        if fixture.away_score > fixture.home_score:
            return 3
        if fixture.away_score < fixture.home_score:
            return 0
        return 1

    return 0


def recent_form(team, before=None, window=5):
    fixtures = _team_recent_fixtures(team, before=before, window=window)
    if not fixtures:
        return 0.5
    points = sum(_team_points(team, fx) for fx in fixtures)
    return round(points / max(len(fixtures), 1), 2)


def rolling_goals_avg(team, before=None, window=5):
    fixtures = _team_recent_fixtures(team, before=before, window=window)
    if not fixtures:
        return 1.2
    scored = sum(
        fx.home_score if fx.home_team_id == team.id else fx.away_score
        for fx in fixtures
        if fx.home_score is not None and fx.away_score is not None
    )
    return round(scored / max(len(fixtures), 1), 2)


def head_to_head_rate(home_team, away_team, before=None, window=5):
    qs = Fixture.objects.filter(status="FINISHED")
    if before is not None:
        qs = qs.filter(kickoff__lt=before)
    else:
        qs = qs.filter(kickoff__lt=timezone.now())
    qs = qs.filter(
        Q(home_team=home_team, away_team=away_team) | Q(home_team=away_team, away_team=home_team)
    ).order_by("-kickoff")[:window]

    if not qs.exists():
        return 0.5

    home_wins = sum(1 for fx in qs if fx.home_team_id == home_team.id and fx.home_score is not None and fx.away_score is not None and fx.home_score > fx.away_score)
    return round(home_wins / max(len(qs), 1), 2)


def result_label(fixture):
    if fixture.home_score is None or fixture.away_score is None:
        return None
    if fixture.home_score > fixture.away_score:
        return 0
    if fixture.home_score < fixture.away_score:
        return 2
    return 1


def build_training_dataframe(league=None, since=None):
    import pandas as pd

    qs = Fixture.objects.filter(status="FINISHED").select_related("home_team", "away_team")
    if league:
        qs = qs.filter(league=league)
    if since:
        qs = qs.filter(kickoff__gte=since)

    rows = []
    for fx in qs:
        rows.append(
            {
                "fixture_id": fx.id,
                "home_team": fx.home_team_id,
                "away_team": fx.away_team_id,
                "home_recent_form": recent_form(fx.home_team, before=fx.kickoff),
                "away_recent_form": recent_form(fx.away_team, before=fx.kickoff),
                "home_goals_avg": rolling_goals_avg(fx.home_team, before=fx.kickoff),
                "away_goals_avg": rolling_goals_avg(fx.away_team, before=fx.kickoff),
                "h2h_home_win_rate": head_to_head_rate(fx.home_team, fx.away_team, before=fx.kickoff),
                "result": result_label(fx),
            }
        )

    return pd.DataFrame(rows)
