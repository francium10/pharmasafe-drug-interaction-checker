import axios from 'axios';

const API_VERSION = 'v1';
const BASE_URL = process.env.REACT_APP_API_URL || `/api/${API_VERSION}`;

// Create axios instance
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 10000
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // You can add auth tokens here if needed
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error.response?.data?.error || error.message || 'Something went wrong';
    return Promise.reject(new Error(message));
  }
);

// Drug API calls
export const drugAPI = {
  // Get all drugs with optional filtering
  getAll: (params = {}) => api.get('/drugs', { params }),
  
  // Search drugs
  search: (query, category = '') => 
    api.get('/drugs/search', { params: { q: query, category } }),
  
  // Get single drug by ID
  getById: (id) => api.get(`/drugs/${id}`),
  
  // Get all categories
  getCategories: () => api.get('/drugs/categories'),
  
  // Get drugs by category
  getByCategory: (category) => api.get(`/drugs/category/${category}`)
};

// Interaction API calls
export const interactionAPI = {
  // Check interactions between multiple drugs
  check: (drugNames) => 
    api.post('/interactions/check', { drugNames }),
  
  // Check interactions by IDs
  checkByIds: (drugIds) => 
    api.post('/interactions/check', { drugIds }),
  
  // Get interaction between two specific drugs
  getBetween: (drug1, drug2) => 
    api.get(`/interactions/${encodeURIComponent(drug1)}/${encodeURIComponent(drug2)}`),
  
  // Get all interactions for a drug
  getForDrug: (drugName, severity = '') => 
    api.get(`/interactions/drug/${encodeURIComponent(drugName)}`, { params: { severity } }),
  
  // Get statistics
  getStats: () => api.get('/interactions/stats'),
  
  // Get severity levels info
  getSeverityLevels: () => api.get('/interactions/severity-levels')
};

// Health check
export const healthCheck = () => api.get('/health');

export default api;
