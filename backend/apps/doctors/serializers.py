from rest_framework import serializers
from apps.accounts.serializers import UserSerializer
from .models import Doctor, Department


class DepartmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Department
        fields = '__all__'


class DoctorSerializer(serializers.ModelSerializer):
    user_detail = UserSerializer(source='user', read_only=True)
    department_name = serializers.CharField(source='department.name', read_only=True)

    class Meta:
        model = Doctor
        fields = [
            'id', 'user', 'user_detail', 'department', 'department_name',
            'specialization', 'qualification', 'license_number',
            'years_of_experience', 'consultation_fee', 'available_days',
            'available_time_start', 'available_time_end', 'is_available',
            'created_at',
        ]
