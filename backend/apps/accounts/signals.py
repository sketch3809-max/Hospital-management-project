from django.db.models.signals import post_save
from django.dispatch import receiver
from django.conf import settings


@receiver(post_save, sender=settings.AUTH_USER_MODEL)
def create_user_role_profiles(sender, instance, created, **kwargs):
    """
    Whenever a new User is created with role='patient' or role='doctor',
    automatically ensure a matching profile is created so the account can
    be used right away in dashboards and appointment booking.
    """
    if not created:
        return

    if instance.role == 'patient':
        from apps.patients.models import Patient
        Patient.objects.get_or_create(user=instance)

    elif instance.role == 'doctor':
        from apps.doctors.models import Doctor, Department
        dept, _ = Department.objects.get_or_create(
            name='General Medicine',
            defaults={'description': 'General healthcare and clinical consultations'}
        )
        Doctor.objects.get_or_create(
            user=instance,
            defaults={
                'department': dept,
                'specialization': 'General Physician',
                'qualification': 'MBBS, MD',
                'license_number': f"DOC-{instance.id:04d}-{instance.username[:4].upper()}",
                'years_of_experience': 5,
                'consultation_fee': 500,
                'available_days': 'Mon,Tue,Wed,Thu,Fri,Sat',
                'is_available': True,
            }
        )

