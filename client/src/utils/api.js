// client/src/utils/api.js
import axios from "axios";

const defaultBase = "http://localhost:5000/api";

// detect electron preload
const isElectron = typeof window !== "undefined" && window.electronEnv;
const baseURL = isElectron ? window.electronEnv.API_URL : defaultBase;

const api = axios.create({
  baseURL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
