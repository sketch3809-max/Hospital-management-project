from django.db import models


class SymptomCheckLog(models.Model):
    """Stores each AI symptom-assistant conversation for audit/history."""
    patient = models.ForeignKey('patients.Patient', on_delete=models.CASCADE, related_name='symptom_checks')
    symptoms_text = models.TextField()
    ai_response = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Symptom check for {self.patient} at {self.created_at}"
