from rest_framework import serializers
from .models import VisitorLog


class VisitorLogSerializer(serializers.ModelSerializer):
    patient_name = serializers.CharField(source='patient.user.get_full_name', read_only=True)

    class Meta:
        model = VisitorLog
        fields = '__all__'
        read_only_fields = ['checked_in_by']
