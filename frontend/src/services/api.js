// import axios from "axios";

// const API = axios.create({
//   baseURL: "https://stageconnect-backend-kappa.vercel.app/api",
// });

// // Ajouter automatiquement le token JWT aux requêtes protégées
// API.interceptors.request.use((config) => {
//   const token = localStorage.getItem("token");

//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }

//   return config;
// });

// export default API;

import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.DEV
    ? "http://localhost:5000/api"
    : "https://stageconnect-backend-kappa.vercel.app/api",
});

// Ajouter automatiquement le token JWT aux requêtes protégées
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default API;
