from rest_framework.routers import DefaultRouter
from .views import VisitorLogViewSet

router = DefaultRouter()
router.register('visitor-logs', VisitorLogViewSet, basename='visitor-log')

urlpatterns = router.urls
