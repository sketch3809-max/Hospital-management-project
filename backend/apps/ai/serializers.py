from rest_framework import serializers
from .models import SymptomCheckLog


class SymptomCheckLogSerializer(serializers.ModelSerializer):
    class Meta:
        model = SymptomCheckLog
        fields = '__all__'
        read_only_fields = ['ai_response']


class SymptomCheckRequestSerializer(serializers.Serializer):
    symptoms_text = serializers.CharField()
