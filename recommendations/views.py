from rest_framework.response import Response
from rest_framework.views import APIView

from .engine import rank_predictions


class TopPicksView(APIView):
    def get(self, request):
        min_odds = request.query_params.get("min_odds")
        max_odds = request.query_params.get("max_odds")
        target = (float(min_odds), float(max_odds)) if min_odds and max_odds else None
        results = rank_predictions(target_odds=target)
        return Response(results)
