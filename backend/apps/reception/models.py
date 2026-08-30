from django.db import models


class VisitorLog(models.Model):
    """Front-desk check-in log for walk-in patients / visitors."""
    patient = models.ForeignKey('patients.Patient', on_delete=models.CASCADE, related_name='visitor_logs')
    purpose = models.CharField(max_length=255)
    checked_in_by = models.ForeignKey('accounts.User', on_delete=models.SET_NULL, null=True)
    check_in_time = models.DateTimeField(auto_now_add=True)
    check_out_time = models.DateTimeField(null=True, blank=True)

    def __str__(self):
        return f"{self.patient} - {self.purpose}"
