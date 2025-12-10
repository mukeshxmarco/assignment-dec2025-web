import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth APIs
export const signup = (data) => api.post('/auth/signup', data);
export const login = (data) => api.post('/auth/login', data);

// User APIs
export const getUserProfile = () => api.get('/user/profile');
export const updateBasicInfo = (data) => api.post('/user/basic', data);
export const verifyOtp = (data) => api.post('/user/verify', data);
export const addCard = (data) => api.post('/user/cards', data);
export const getUserCards = () => api.get('/user/cards');

export default api;
