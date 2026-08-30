from rest_framework import serializers
from apps.accounts.serializers import UserSerializer
from .models import Patient, MedicalHistory


class MedicalHistorySerializer(serializers.ModelSerializer):
    class Meta:
        model = MedicalHistory
        fields = '__all__'


class PatientSerializer(serializers.ModelSerializer):
    user_detail = UserSerializer(source='user', read_only=True)
    medical_history = MedicalHistorySerializer(many=True, read_only=True)

    class Meta:
        model = Patient
        fields = [
            'id', 'user', 'user_detail', 'blood_group', 'emergency_contact_name',
            'emergency_contact_number', 'allergies', 'chronic_conditions',
            'height_cm', 'weight_kg', 'created_at', 'medical_history',
        ]
