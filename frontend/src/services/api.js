import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000/api/v1/";

const api = axios.create({
  baseURL: BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const registerUser = (data) => api.post("auth/register/", data);
export const loginUser = (data) => api.post("auth/login/", data);
export const getTasks = () => api.get("tasks/");
export const createTask = (data) => api.post("tasks/", data);
export const updateTask = (id, data) => api.put(`tasks/${id}/`, data);
export const deleteTask = (id) => api.delete(`tasks/${id}/`);

export default api;
