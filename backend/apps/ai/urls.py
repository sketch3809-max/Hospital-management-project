from django.urls import path
from .views import SymptomCheckView, SymptomCheckHistoryView

urlpatterns = [
    path('symptom-check/', SymptomCheckView.as_view(), name='symptom-check'),
    path('symptom-check/history/', SymptomCheckHistoryView.as_view(), name='symptom-check-history'),
]
