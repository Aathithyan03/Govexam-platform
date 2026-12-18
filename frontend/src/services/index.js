import api from './api';

// ---- AUTH ----
export const authService = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
  verifyEmail: (token) => api.get(`/auth/verify-email?token=${token}`),
  forgotPassword: (data) => api.post('/auth/forgot-password', data),
  resetPassword: (data) => api.post('/auth/reset-password', data),
};

// ---- EXAMS ----
export const examService = {
  getAll: (params) => api.get('/exams', { params }),
  getPublic: (params) => api.get('/exams/public', { params }),
  getById: (id) => api.get(`/exams/${id}`),
  getFeatured: () => api.get('/exams/featured'),
  create: (data) => api.post('/admin/exams', data),
  update: (id, data) => api.put(`/admin/exams/${id}`, data),
  delete: (id) => api.delete(`/admin/exams/${id}`),
  toggleSave: (id) => api.post(`/candidate/exams/${id}/save`),
  getSaved: (params) => api.get('/candidate/exams/saved', { params }),
};

// ---- CATEGORIES ----
export const categoryService = {
  getActive: () => api.get('/categories/public'),
  getAll: () => api.get('/admin/categories'),
  create: (data) => api.post('/admin/categories', data),
  update: (id, data) => api.put(`/admin/categories/${id}`, data),
  delete: (id) => api.delete(`/admin/categories/${id}`),
};

// ---- APPLICATIONS ----
export const applicationService = {
  apply: (data) => api.post('/candidate/applications', data),
  getMine: (params) => api.get('/candidate/applications', { params }),
  getById: (id) => api.get(`/candidate/applications/${id}`),
  withdraw: (id) => api.post(`/candidate/applications/${id}/withdraw`),
  getAll: (params) => api.get('/admin/applications', { params }),
  getByExam: (examId, params) => api.get(`/admin/applications/exam/${examId}`, { params }),
  updateStatus: (id, data) => api.patch(`/admin/applications/${id}/status`, data),
};

// ---- DOCUMENTS ----
export const documentService = {
  upload: (formData) => api.post('/documents/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  getMine: () => api.get('/documents/my-documents'),
  delete: (id) => api.delete(`/documents/${id}`),
};

// ---- NOTIFICATIONS ----
export const notificationService = {
  getMine: (params) => api.get('/notifications', { params }),
  getUnreadCount: () => api.get('/notifications/unread-count'),
  markRead: (id) => api.patch(`/notifications/${id}/read`),
  markAllRead: () => api.patch('/notifications/mark-all-read'),
};


// ---- USER ----
export const userService = {
  getMe: () => api.get('/users/me'),
  updateProfile: (data) => api.put('/users/me', data),
  uploadAvatar: (formData) => api.post('/users/me/profile-picture', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),

  // Admin user management
  getAll: (params) => api.get('/users/admin/users', { params }),
  toggleStatus: (id) => api.patch(`/users/admin/users/${id}/toggle-status`),
};


// ---- DASHBOARD ----
export const dashboardService = {
  getStats: () => api.get('/admin/dashboard/stats'),
};
