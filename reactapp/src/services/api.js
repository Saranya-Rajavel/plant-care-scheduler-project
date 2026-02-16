/*import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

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

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
};

export const plantAPI = {
  getPlants: (params) => api.get('/plants', { params }),
  addPlant: (plantData) => api.post('/plants', plantData),
  updatePlant: (id, plantData) => api.put(`/plants/${id}`, plantData),
  deletePlant: (id) => api.delete(`/plants/${id}`),
  getStats: () => api.get('/plants/stats'),
  uploadImage: (formData) => {
    return axios.post(`${API_BASE_URL}/upload/image`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
  }
};

export const speciesAPI = {
  getAllSpecies: () => api.get('/species'),
  getSpeciesById: (id) => api.get(`/species/${id}`),
  searchSpecies: (name) => api.get(`/species/search?name=${name}`),
};

export const taskAPI = {
  getTasks: () => api.get('/tasks'),
  getUpcomingTasks: () => api.get('/tasks/upcoming'),
  getTasksByStatus: (status) => api.get(`/tasks/by-status?status=${status}`),
  getOverdueTasks: () => api.get('/tasks/overdue'),
  addTask: (taskData) => api.post('/tasks', taskData),
  updateTaskStatus: (id, status) => api.put(`/tasks/${id}/status?status=${status}`),
  completeTask: (id) => api.put(`/tasks/${id}/complete`),
  deleteTask: (id) => api.delete(`/tasks/${id}`),
  getPlantTasks: (plantId) => api.get(`/tasks/plant/${plantId}`),
};

export const consultationAPI = {
  requestConsultation: (specialistId, plantId) => 
    api.post(`/consultations/request?specialistId=${specialistId}&plantId=${plantId}`),
  getMyConsultations: () => api.get('/consultations/my-requests'),
  getSpecialistConsultations: () => api.get('/consultations/specialist'),
  getSpecialists: () => api.get('/consultations/specialists'),
  acceptConsultation: (id) => api.put(`/consultations/${id}/accept`),
};

export const adminAPI = {
  getAllUsers: () => api.get('/admin/users'),
  toggleUserActive: (id) => api.put(`/admin/users/${id}/toggle-active`),
  toggleUserPremium: (id) => api.put(`/admin/users/${id}/toggle-premium`),
  updateUserRole: (id, role) => api.put(`/admin/users/${id}/role?role=${role}`),
  getSystemAnalytics: () => api.get('/admin/analytics'),
};

export const healthAPI = {
  addHealthRecord: (data) => api.post('/health/record', data),
  getPlantHealthHistory: (plantId) => api.get(`/health/plant/${plantId}`),
  getMyHealthRecords: () => api.get('/health/my-records'),
};

export default api;
*/

import axios from 'axios';

// Base URL for your local Spring Boot backend
const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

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

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
};

export const plantAPI = {
  getPlants: (params) => api.get('/plants', { params }),
  addPlant: (plantData) => api.post('/plants', plantData),
  updatePlant: (id, plantData) => api.put(`/plants/${id}`, plantData),
  deletePlant: (id) => api.delete(`/plants/${id}`),
  getStats: () => api.get('/plants/stats'),
  // ✅ Fixed: use the same api instance and localhost backend
  uploadImage: (formData) =>
    api.post('/upload/image', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }),
};

export const speciesAPI = {
  getAllSpecies: () => api.get('/species'),
  getSpeciesById: (id) => api.get(`/species/${id}`),
  searchSpecies: (name) => api.get(`/species/search?name=${name}`),
};

export const taskAPI = {
  getTasks: () => api.get('/tasks'),
  getUpcomingTasks: () => api.get('/tasks/upcoming'),
  getTasksByStatus: (status) => api.get(`/tasks/by-status?status=${status}`),
  getOverdueTasks: () => api.get('/tasks/overdue'),
  addTask: (taskData) => api.post('/tasks', taskData),
  updateTaskStatus: (id, status) => api.put(`/tasks/${id}/status?status=${status}`),
  completeTask: (id) => api.put(`/tasks/${id}/complete`),
  deleteTask: (id) => api.delete(`/tasks/${id}`),
  getPlantTasks: (plantId) => api.get(`/tasks/plant/${plantId}`),
};

export const consultationAPI = {
  requestConsultation: (specialistId, plantId) =>
    api.post(`/consultations/request?specialistId=${specialistId}&plantId=${plantId}`),
  getMyConsultations: () => api.get('/consultations/my-requests'),
  getSpecialistConsultations: () => api.get('/consultations/specialist'),
  getSpecialists: () => api.get('/consultations/specialists'),
  acceptConsultation: (id) => api.put(`/consultations/${id}/accept`),
};

export const adminAPI = {
  getAllUsers: () => api.get('/admin/users'),
  toggleUserActive: (id) => api.put(`/admin/users/${id}/toggle-active`),
  toggleUserPremium: (id) => api.put(`/admin/users/${id}/toggle-premium`),
  updateUserRole: (id, role) => api.put(`/admin/users/${id}/role?role=${role}`),
  getSystemAnalytics: () => api.get('/admin/analytics'),
};

export const healthAPI = {
  addHealthRecord: (data) => api.post('/health/record', data),
  getPlantHealthHistory: (plantId) => api.get(`/health/plant/${plantId}`),
  getMyHealthRecords: () => api.get('/health/my-records'),
};

export default api;
