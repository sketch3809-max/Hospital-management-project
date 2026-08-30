from rest_framework import viewsets, permissions
from .models import Patient, MedicalHistory
from .serializers import PatientSerializer, MedicalHistorySerializer


class PatientViewSet(viewsets.ModelViewSet):
    queryset = Patient.objects.select_related('user').all().order_by('-created_at', '-id')
    serializer_class = PatientSerializer
    permission_classes = [permissions.IsAuthenticated]
    search_fields = ['user__first_name', 'user__last_name']

    def get_queryset(self):
        user = self.request.user
        if user.role == 'patient':
            return Patient.objects.filter(user=user).order_by('-created_at', '-id')
        return super().get_queryset()


class MedicalHistoryViewSet(viewsets.ModelViewSet):
    queryset = MedicalHistory.objects.all().order_by('-recorded_date', '-id')
    serializer_class = MedicalHistorySerializer
    permission_classes = [permissions.IsAuthenticated]
    filterset_fields = ['patient', 'doctor']

    def get_queryset(self):
        user = self.request.user
        if user.role == 'patient':
            return MedicalHistory.objects.filter(patient__user=user).order_by('-recorded_date', '-id')
        return super().get_queryset()
