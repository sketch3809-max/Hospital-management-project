from rest_framework import viewsets, permissions
from .models import LabTest, LabReport
from .serializers import LabTestSerializer, LabReportSerializer


class LabTestViewSet(viewsets.ModelViewSet):
    queryset = LabTest.objects.all().order_by('name', 'id')
    serializer_class = LabTestSerializer
    permission_classes = [permissions.IsAuthenticated]
    search_fields = ['name']


class LabReportViewSet(viewsets.ModelViewSet):
    queryset = LabReport.objects.select_related('patient__user', 'test', 'doctor__user').all().order_by('-requested_at', '-id')
    serializer_class = LabReportSerializer
    permission_classes = [permissions.IsAuthenticated]
    filterset_fields = ['status', 'patient', 'doctor']

    def get_queryset(self):
        user = self.request.user
        qs = super().get_queryset()
        if user.role == 'patient':
            return qs.filter(patient__user=user)
        if user.role == 'doctor':
            return qs.filter(doctor__user=user)
        return qs

    def perform_update(self, serializer):
        if serializer.validated_data.get('status') == LabReport.Status.IN_PROGRESS:
            serializer.save(technician=self.request.user)
        else:
            serializer.save()
