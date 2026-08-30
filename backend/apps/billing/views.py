from rest_framework import viewsets, permissions
from .models import Invoice, Payment
from .serializers import InvoiceSerializer, PaymentSerializer


class InvoiceViewSet(viewsets.ModelViewSet):
    queryset = Invoice.objects.select_related('patient__user').all().order_by('-created_at', '-id')
    serializer_class = InvoiceSerializer
    permission_classes = [permissions.IsAuthenticated]
    filterset_fields = ['status', 'patient']

    def get_queryset(self):
        user = self.request.user
        qs = super().get_queryset()
        if user.role == 'patient':
            return qs.filter(patient__user=user)
        return qs

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)


class PaymentViewSet(viewsets.ModelViewSet):
    """
    Records a payment against an invoice.
    NOTE: Actual online-gateway charge creation/verification (Razorpay/Stripe/etc.)
    should be implemented here using PAYMENT_KEY_ID / PAYMENT_KEY_SECRET from settings.
    This scaffold only stores the resulting transaction record.
    """
    queryset = Payment.objects.select_related('invoice__patient__user').all().order_by('-created_at', '-id')
    serializer_class = PaymentSerializer
    permission_classes = [permissions.IsAuthenticated]
    filterset_fields = ['invoice', 'method']

    def get_queryset(self):
        user = self.request.user
        qs = super().get_queryset()
        if user.role == 'patient':
            return qs.filter(invoice__patient__user=user)
        return qs

    def perform_create(self, serializer):
        payment = serializer.save()
        invoice = payment.invoice
        total_paid = sum(p.amount_paid for p in invoice.payments.all())
        if total_paid >= invoice.total_amount:
            invoice.status = Invoice.Status.PAID
            invoice.save(update_fields=['status'])
