from rest_framework.routers import DefaultRouter
from .views import LabTestViewSet, LabReportViewSet

router = DefaultRouter()
router.register('tests', LabTestViewSet, basename='lab-test')
router.register('reports', LabReportViewSet, basename='lab-report')

urlpatterns = router.urls
