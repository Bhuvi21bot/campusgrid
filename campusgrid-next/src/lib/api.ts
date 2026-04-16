// lib/api.ts
import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  try {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
  } catch {}
  return config;
});

// ── Students ──────────────────────────────────────────────
export const studentsApi = {
  getAll: () => api.get('/students'),
  getById: (id: string) => api.get(`/students/${id}`),
  connect: (id: string) => api.post(`/students/${id}/connect`),
};

// ── Clubs ─────────────────────────────────────────────────
export const clubsApi = {
  getAll: () => api.get('/clubs'),
  join: (id: string) => api.post(`/clubs/${id}/join`),
};

// ── Opportunities ─────────────────────────────────────────
export const opportunitiesApi = {
  getAll: () => api.get('/opportunities'),
  apply: (id: string) => api.post(`/opportunities/${id}/apply`),
};

// ── Mentors ───────────────────────────────────────────────
export const mentorsApi = {
  getAll: () => api.get('/mentors'),
  connect: (id: string) => api.post(`/mentors/${id}/connect`),
};

// ── Dashboard / Academics ────────────────────────────────
export const dashboardApi = {
  getAcademics: () => api.get('/dashboard/academics'),
  getRevaluations: () => api.get('/revaluation'),
  submitRevaluation: (data: object) => api.post('/revaluation', data),
};

// ── Chat (AI) ─────────────────────────────────────────────
export const chatApi = {
  sendMessage: (messages: { role: string; content: string }[]) =>
    api.post('/chat', { messages }),
};

export default api;
