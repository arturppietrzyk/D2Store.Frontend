import axios from "axios";

export const BASE_URL = "http://localhost:5112/";

const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" }
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("expiresAt");
      window.dispatchEvent(new Event("auth-session-expired"));
    }
    return Promise.reject(error);
  }
);

export default apiClient;