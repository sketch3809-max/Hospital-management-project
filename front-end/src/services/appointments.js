import api from "../api/axios";

// Appointments CRUD
export const getAppointments = (params) => api.get("/appointments/", { params });
export const getAppointment = (id) => api.get(`/appointments/${id}/`);
export const createAppointment = (data) => api.post("/appointments/", data);
export const updateAppointment = (id, data) => api.patch(`/appointments/${id}/`, data);
export const cancelAppointment = (id) => api.delete(`/appointments/${id}/`);

// Prescriptions
export const getPrescriptions = (params) => api.get("/appointments/prescriptions/", { params });
export const getPrescription = (id) => api.get(`/appointments/prescriptions/${id}/`);
export const createPrescription = (data) => api.post("/appointments/prescriptions/", data);
export const updatePrescription = (id, data) => api.patch(`/appointments/prescriptions/${id}/`, data);
