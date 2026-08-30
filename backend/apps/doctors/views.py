from rest_framework import viewsets, permissions
from .models import Doctor, Department
from .serializers import DoctorSerializer, DepartmentSerializer
from apps.accounts.permissions import IsAdminOrReadOnly


class DepartmentViewSet(viewsets.ModelViewSet):
    queryset = Department.objects.all().order_by('name', 'id')
    serializer_class = DepartmentSerializer
    permission_classes = [IsAdminOrReadOnly]
    search_fields = ['name']


class DoctorViewSet(viewsets.ModelViewSet):
    queryset = Doctor.objects.select_related('user', 'department').all().order_by('-id')
    serializer_class = DoctorSerializer
    permission_classes = [permissions.IsAuthenticated]
    filterset_fields = ['department', 'is_available', 'specialization']
    search_fields = ['user__first_name', 'user__last_name', 'specialization']

    def get_permissions(self):
        if self.action in ['create', 'update', 'partial_update', 'destroy']:
            return [IsAdminOrReadOnly()]
        return super().get_permissions()
