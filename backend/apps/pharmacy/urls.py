from rest_framework.routers import DefaultRouter
from .views import MedicineViewSet, MedicineOrderViewSet

router = DefaultRouter()
router.register('orders', MedicineOrderViewSet, basename='medicine-order')
router.register('', MedicineViewSet, basename='medicine')

urlpatterns = router.urls
