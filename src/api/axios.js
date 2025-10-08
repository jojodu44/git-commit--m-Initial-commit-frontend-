// frontend/src/api/axios.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api", // ton backend
});

// Intercepteur pour ajouter le token aux requêtes protégées
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token"); // récupère le token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;