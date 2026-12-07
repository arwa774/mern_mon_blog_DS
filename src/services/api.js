import axios from 'axios';
import { store } from '../redux/store';
import { logout } from '../redux/authSlice';

// URL d'API dynamique : Render en production (VITE_API_URL), localhost en developpement
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
});

api.interceptors.request.use((config) => {
  const token = store.getState().auth.token || localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Defi 2 (S8) : deconnexion automatique quand Express repond 401 (jeton expire ou invalide)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Seulement si un jeton avait ete envoye : un mauvais mot de passe sur /login renvoie aussi 401
    if (error.response?.status === 401 && error.config?.headers?.Authorization) {
      store.dispatch(logout());
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
