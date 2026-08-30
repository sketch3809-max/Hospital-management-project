import api from "../api/axios";

// Lab Reports
export const getLabReports = (params) => api.get("/laboratory/reports/", { params });
export const getLabReport = (id) => api.get(`/laboratory/reports/${id}/`);
export const createLabReport = (data) => api.post("/laboratory/reports/", data);
export const updateLabReport = (id, data) => api.patch(`/laboratory/reports/${id}/`, data);

// Lab Test Requests
export const getLabTests = (params) => api.get("/laboratory/tests/", { params });
export const createLabTestRequest = (data) => api.post("/laboratory/tests/", data);
export const updateLabTest = (id, data) => api.patch(`/laboratory/tests/${id}/`, data);
