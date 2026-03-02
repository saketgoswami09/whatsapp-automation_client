import axios from "axios";
const api = axios.create({ baseURL: "/api" });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(null, err => {
  if (err.response?.status === 401) window.location.href = '/login';
  return Promise.reject(err);
});
export default api;