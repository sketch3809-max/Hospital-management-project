import api from "../api/axios";

export const register = (payload) => api.post("/auth/register/", payload);

export const login = async (username, password) => {
  const { data } = await api.post("/auth/login/", { username, password });
  localStorage.setItem("access", data.access);
  localStorage.setItem("refresh", data.refresh);
  localStorage.setItem("user", JSON.stringify(data.user));
  return data.user;
};

export const logout = () => {
  localStorage.removeItem("access");
  localStorage.removeItem("refresh");
  localStorage.removeItem("user");
};

export const getMe = () => api.get("/auth/me/");
export const updateMe = (payload) => api.patch("/auth/me/", payload);
export const changePassword = (payload) => api.post("/auth/change-password/", payload);
export const listUsers = () => api.get("/auth/users/");
