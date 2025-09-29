// Services/api.js - Updated
import axios from 'axios';

const API_BASE_URL = 'https://air-bnb-clone-backend.vercel.app/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Enhanced API functions with better error handling
export const propertyAPI = {
  getAll: () => api.get('/properties'),
  getById: (id) => api.get(`/properties/${id}`),
  search: (params) => api.get('/properties/search', { params })
};

export const experienceAPI = {
  getAll: () => api.get('/experiences'),
  getById: (id) => api.get(`/experiences/${id}`),
  getByCategory: (category) => api.get(`/experiences/category/${category}`),
  search: (params) => api.get('/experiences/search', { params })
};

export const servicesAPI = {
  getAll: () => api.get('/services'),
  getById: (id) => api.get(`/services/${id}`),
  getByCategory: (category) => api.get(`/services/category/${category}`),
  search: (params) => api.get('/services/search', { params })
};

// Helper function to extract data from different API response structures
export const extractData = (response) => {
  if (!response.data) return null;
  
  // If response has success field (your structure)
  if (response.data.success && response.data.data) {
    return response.data.data;
  }
  
  // If response is direct array or object
  if (Array.isArray(response.data) || typeof response.data === 'object') {
    return response.data;
  }
  
  return null;
};

export default api;