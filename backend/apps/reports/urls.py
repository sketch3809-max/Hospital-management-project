from django.urls import path
from .views import AppointmentsReportView, RevenueReportView, PharmacyReportView, LabReportSummaryView

urlpatterns = [
    path('appointments/', AppointmentsReportView.as_view(), name='report-appointments'),
    path('revenue/', RevenueReportView.as_view(), name='report-revenue'),
    path('pharmacy/', PharmacyReportView.as_view(), name='report-pharmacy'),
    path('laboratory/', LabReportSummaryView.as_view(), name='report-laboratory'),
]
