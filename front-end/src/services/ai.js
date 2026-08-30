import api from "../api/axios";

// Matches backend: /api/ai/symptom-check/
export const analyzeSymptoms = (data) => api.post("/ai/symptom-check/", data);
export const getChatHistory = (params) =>
  api.get("/ai/symptom-check/history/", { params });
