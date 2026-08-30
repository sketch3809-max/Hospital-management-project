from django.db import models


class LabTest(models.Model):
    name = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    price = models.DecimalField(max_digits=10, decimal_places=2)

    class Meta:
        ordering = ['name']

    def __str__(self):
        return self.name


class LabReport(models.Model):
    class Status(models.TextChoices):
        REQUESTED = 'requested', 'Requested'
        SAMPLE_COLLECTED = 'sample_collected', 'Sample Collected'
        IN_PROGRESS = 'in_progress', 'In Progress'
        COMPLETED = 'completed', 'Completed'

    patient = models.ForeignKey('patients.Patient', on_delete=models.CASCADE, related_name='lab_reports')
    doctor = models.ForeignKey('doctors.Doctor', on_delete=models.SET_NULL, null=True, related_name='lab_requests')
    test = models.ForeignKey(LabTest, on_delete=models.CASCADE, related_name='reports')
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.REQUESTED)
    result = models.TextField(blank=True)
    result_file = models.FileField(upload_to='lab_reports/', blank=True, null=True)
    technician = models.ForeignKey(
        'accounts.User', on_delete=models.SET_NULL, null=True, blank=True, related_name='processed_lab_reports'
    )
    requested_at = models.DateTimeField(auto_now_add=True)
    completed_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        ordering = ['-requested_at']

    def __str__(self):
        return f"{self.test} for {self.patient}"

