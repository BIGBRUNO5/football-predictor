from django.urls import path

from .views import TopPicksView

urlpatterns = [
    path("top-picks/", TopPicksView.as_view(), name="top-picks"),
]
