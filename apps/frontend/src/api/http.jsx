import axios from 'axios';
import { getToken } from '../utils/storage.jsx';

const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api';

export const http = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' }
});

http.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
