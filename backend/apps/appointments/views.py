from rest_framework import viewsets, permissions
from .models import Appointment, Prescription
from .serializers import AppointmentSerializer, PrescriptionSerializer


class AppointmentViewSet(viewsets.ModelViewSet):
    queryset = Appointment.objects.select_related('patient__user', 'doctor__user').all().order_by('-appointment_date', '-appointment_time', '-id')
    serializer_class = AppointmentSerializer
    permission_classes = [permissions.IsAuthenticated]
    filterset_fields = ['status', 'doctor', 'patient', 'appointment_date']
    search_fields = ['patient__user__first_name', 'doctor__user__first_name', 'reason']

    def get_queryset(self):
        user = self.request.user
        qs = super().get_queryset()
        if user.role == 'patient':
            return qs.filter(patient__user=user)
        if user.role == 'doctor':
            return qs.filter(doctor__user=user)
        return qs

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)


class PrescriptionViewSet(viewsets.ModelViewSet):
    queryset = Prescription.objects.select_related('appointment').all().order_by('-created_at', '-id')
    serializer_class = PrescriptionSerializer
    permission_classes = [permissions.IsAuthenticated]
    filterset_fields = ['appointment']

    def get_queryset(self):
        user = self.request.user
        qs = super().get_queryset()
        if user.role == 'patient':
            return qs.filter(appointment__patient__user=user)
        if user.role == 'doctor':
            return qs.filter(appointment__doctor__user=user)
        return qs
