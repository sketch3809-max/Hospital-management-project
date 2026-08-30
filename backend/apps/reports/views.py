from datetime import date
from django.db.models import Sum, Count
from rest_framework import permissions
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.appointments.models import Appointment
from apps.billing.models import Invoice
from apps.pharmacy.models import MedicineOrder
from apps.laboratory.models import LabReport


class AppointmentsReportView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        qs = Appointment.objects.all()
        by_status = qs.values('status').annotate(count=Count('id'))
        by_doctor = qs.values('doctor__user__first_name', 'doctor__user__last_name').annotate(count=Count('id'))
        return Response({'by_status': list(by_status), 'by_doctor': list(by_doctor)})


class RevenueReportView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        qs = Invoice.objects.filter(status=Invoice.Status.PAID)
        total_revenue = qs.aggregate(total=Sum('total_amount'))['total'] or 0
        today_revenue = qs.filter(created_at__date=date.today()).aggregate(total=Sum('total_amount'))['total'] or 0
        return Response({'total_revenue': total_revenue, 'today_revenue': today_revenue})


class PharmacyReportView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        low_stock_count = MedicineOrder.objects.filter(medicine__stock_quantity__lte=10).count()
        by_status = MedicineOrder.objects.values('status').annotate(count=Count('id'))
        return Response({'low_stock_alerts': low_stock_count, 'orders_by_status': list(by_status)})


class LabReportSummaryView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        by_status = LabReport.objects.values('status').annotate(count=Count('id'))
        return Response({'by_status': list(by_status)})
