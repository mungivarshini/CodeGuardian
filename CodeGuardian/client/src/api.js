
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

if (import.meta.env.PROD && !API_URL) {
  throw new Error(
    "VITE_API_URL is required in production. Configure your backend URL."
  );
}

const api = axios.create({
  baseURL: API_URL || "http://localhost:5000/api",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("cg_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;
