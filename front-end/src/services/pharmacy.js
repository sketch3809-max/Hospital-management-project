import api from "../api/axios";

// Matches backend: /api/pharmacy/ (MedicineViewSet on "")
export const getMedicines = (params) => api.get("/pharmacy/", { params });
export const getMedicine = (id) => api.get(`/pharmacy/${id}/`);
export const createMedicine = (data) => api.post("/pharmacy/", data);
export const updateMedicine = (id, data) => api.patch(`/pharmacy/${id}/`, data);
export const deleteMedicine = (id) => api.delete(`/pharmacy/${id}/`);

// Medicine orders (dispense / issue)
export const getMedicineIssues = (params) => api.get("/pharmacy/orders/", { params });
export const issueMedicine = (data) => api.post("/pharmacy/orders/", data);

export const getLowStockMedicines = () =>
  api.get("/pharmacy/", { params: { low_stock: true } });
