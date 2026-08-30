from rest_framework import serializers
from .models import Invoice, Payment


class PaymentSerializer(serializers.ModelSerializer):
    patient_name = serializers.CharField(source='invoice.patient.user.get_full_name', read_only=True, default='')
    patient_id = serializers.IntegerField(source='invoice.patient.id', read_only=True, default=None)
    invoice_no = serializers.IntegerField(source='invoice.id', read_only=True, default=None)
    amount = serializers.DecimalField(source='amount_paid', max_digits=10, decimal_places=2, read_only=True)
    date = serializers.DateTimeField(source='paid_at', read_only=True)

    class Meta:
        model = Payment
        fields = '__all__'



class InvoiceSerializer(serializers.ModelSerializer):
    patient_name = serializers.CharField(source='patient.user.get_full_name', read_only=True)
    payments = PaymentSerializer(many=True, read_only=True)

    class Meta:
        model = Invoice
        fields = '__all__'
        read_only_fields = ['created_by']
