from rest_framework.routers import DefaultRouter
from .views import AppointmentViewSet, PrescriptionViewSet

router = DefaultRouter()
router.register('prescriptions', PrescriptionViewSet, basename='prescription')
router.register('', AppointmentViewSet, basename='appointment')

urlpatterns = router.urls
