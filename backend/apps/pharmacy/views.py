from rest_framework import viewsets, permissions
from .models import Medicine, MedicineOrder
from .serializers import MedicineSerializer, MedicineOrderSerializer


class MedicineViewSet(viewsets.ModelViewSet):
    queryset = Medicine.objects.all().order_by('name', 'id')
    serializer_class = MedicineSerializer
    permission_classes = [permissions.IsAuthenticated]
    filterset_fields = ['category']
    search_fields = ['name', 'manufacturer']


class MedicineOrderViewSet(viewsets.ModelViewSet):
    queryset = MedicineOrder.objects.select_related('patient__user', 'medicine').all().order_by('-created_at', '-id')
    serializer_class = MedicineOrderSerializer
    permission_classes = [permissions.IsAuthenticated]
    filterset_fields = ['status', 'patient']

    def get_queryset(self):
        user = self.request.user
        qs = super().get_queryset()
        if user.role == 'patient':
            return qs.filter(patient__user=user)
        return qs

    def perform_update(self, serializer):
        if serializer.validated_data.get('status') == MedicineOrder.Status.DISPENSED:
            serializer.save(dispensed_by=self.request.user)
        else:
            serializer.save()
