from django.urls import path
from .views import (
    AdminDashboardView,
    DoctorDashboardView,
    PatientDashboardView,
    ReceptionDashboardView,
    PharmacyDashboardView,
    LaboratoryDashboardView,
    BillingDashboardView,
)

urlpatterns = [
    path('admin/', AdminDashboardView.as_view(), name='dashboard-admin'),
    path('doctor/', DoctorDashboardView.as_view(), name='dashboard-doctor'),
    path('patient/', PatientDashboardView.as_view(), name='dashboard-patient'),
    path('reception/', ReceptionDashboardView.as_view(), name='dashboard-reception'),
    path('pharmacy/', PharmacyDashboardView.as_view(), name='dashboard-pharmacy'),
    path('laboratory/', LaboratoryDashboardView.as_view(), name='dashboard-laboratory'),
    path('billing/', BillingDashboardView.as_view(), name='dashboard-billing'),
]

