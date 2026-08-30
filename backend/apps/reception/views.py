from rest_framework import viewsets, permissions
from .models import VisitorLog
from .serializers import VisitorLogSerializer


class VisitorLogViewSet(viewsets.ModelViewSet):
    queryset = VisitorLog.objects.select_related('patient__user').all().order_by('-check_in_time', '-id')
    serializer_class = VisitorLogSerializer
    permission_classes = [permissions.IsAuthenticated]
    filterset_fields = ['patient']

    def perform_create(self, serializer):
        serializer.save(checked_in_by=self.request.user)
