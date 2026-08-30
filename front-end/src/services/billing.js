import api from "../api/axios";

// Matches backend: InvoiceViewSet on /api/billing/
export const getInvoices = (params) => api.get("/billing/", { params });
export const getInvoice = (id) => api.get(`/billing/${id}/`);
export const createInvoice = (data) => api.post("/billing/", data);
export const updateInvoice = (id, data) => api.patch(`/billing/${id}/`, data);

// Payments
export const getPayments = (params) => api.get("/billing/payments/", { params });
export const createPayment = (data) => api.post("/billing/payments/", data);
