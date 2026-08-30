from rest_framework import generics, permissions
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import SymptomCheckLog
from .serializers import SymptomCheckLogSerializer, SymptomCheckRequestSerializer
from . import services


class SymptomCheckHistoryView(generics.ListAPIView):
    serializer_class = SymptomCheckLogSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        qs = SymptomCheckLog.objects.all()
        if user.role == 'patient':
            return qs.filter(patient__user=user)
        return qs


class SymptomCheckView(APIView):
    """POST symptoms_text -> returns AI guidance and logs the interaction."""
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        serializer = SymptomCheckRequestSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        symptoms_text = serializer.validated_data['symptoms_text']

        patient = getattr(request.user, 'patient_profile', None)
        log = SymptomCheckLog.objects.create(
            patient=patient, symptoms_text=symptoms_text, ai_response=''
        ) if patient else None

        try:
            ai_response = services.get_ai_symptom_response(symptoms_text)
        except NotImplementedError as e:
            ai_response = str(e)

        if log:
            log.ai_response = ai_response
            log.save(update_fields=['ai_response'])

        return Response({'symptoms_text': symptoms_text, 'ai_response': ai_response})
