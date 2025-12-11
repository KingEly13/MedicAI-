import axios from "axios";

const API_GATEWAY_URL = import.meta.env.VITE_API_GATEWAY_URL;

const axiosInstance = axios.create({
  baseURL: API_GATEWAY_URL,
  // retirer le header global Content-Type
});

// Ajouter le token JWT si présent
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosInstance;
