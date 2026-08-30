import api from "../api/axios";

// Matches backend dashboard routes
export const getDashboardStats = () => api.get("/dashboard/admin/");
export const getDoctorDashboard = () => api.get("/dashboard/doctor/");
export const getPatientDashboard = () => api.get("/dashboard/patient/");
export const getReceptionDashboard = () => api.get("/dashboard/reception/");
export const getPharmacyDashboard = () => api.get("/dashboard/pharmacy/");
export const getLaboratoryDashboard = () => api.get("/dashboard/laboratory/");
export const getBillingDashboard = () => api.get("/dashboard/billing/");

