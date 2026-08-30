import api from "../api/axios";

export const getProfile = () => api.get("/auth/me/");
export const updateProfile = (payload) => api.patch("/auth/me/", payload);
export const changePassword = (payload) =>
  api.post("/auth/change-password/", payload);
