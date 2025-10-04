import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// إنشاء instance من axios
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// إضافة interceptor لإرفاق token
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

// API endpoints
const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  logout: () => api.post('/auth/logout'),
};

const usersAPI = {
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data) => api.put('/users/profile', data),
  changePassword: (data) => api.put('/users/change-password', data),
};

const pharmaciesAPI = {
  getAll: (params) => api.get('/pharmacies', { params }),
  getPending: () => api.get('/admin/pharmacies/pending'),
  getById: (id) => api.get(`/pharmacies/${id}`),
  getMyPharmacy: () => api.get('/pharmacies/my-pharmacy'),
  create: (data) => api.post('/pharmacies', data),
  update: (id, data) => api.put(`/pharmacies/${id}`, data),
  approve: (id) => api.put(`/admin/pharmacies/${id}/approve`),
  reject: (id, reason) => api.put(`/admin/pharmacies/${id}/reject`, { reason }),
  suspend: (id) => api.put(`/admin/pharmacies/${id}/suspend`),
  activate: (id) => api.put(`/admin/pharmacies/${id}/activate`),
};

const productsAPI = {
  getAll: (params) => api.get('/products', { params }),
  getById: (id) => api.get(`/products/${id}`),
  getByPharmacy: (pharmacyId) => api.get(`/products/pharmacy/${pharmacyId}`),
  create: (data) => api.post('/products', data),
  update: (id, data) => api.put(`/products/${id}`, data),
  delete: (id) => api.delete(`/products/${id}`),
  getLowStock: () => api.get('/products/low-stock'),
  getExpiring: () => api.get('/products/expiring'),
  uploadImage: (id, formData) => api.post(`/products/${id}/image`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  bulkUpload: (formData) => api.post('/products/bulk-upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
};

const ordersAPI = {
  getAll: (params) => api.get('/orders', { params }),
  getById: (id) => api.get(`/orders/${id}`),
  getMyOrders: (params) => api.get('/orders/my-orders', { params }),
  getPharmacyOrders: (params) => api.get('/orders/pharmacy-orders', { params }),
  create: (data) => api.post('/orders', data),
  updateStatus: (id, status) => api.put(`/orders/${id}/status`, { status }),
  cancel: (id, reason) => api.put(`/orders/${id}/cancel`, { reason }),
  getStats: () => api.get('/orders/stats'),
};

const adminAPI = {
  // الإحصائيات
  
  getDashboardStats: () => api.get('/admin/dashboard'),
  getSalesReport: (params) => api.get('/admin/reports/sales', { params }),
  getUsersReport: (params) => api.get('/admin/reports/users', { params }),
  
  // إدارة المستخدمين
  getUsers: (params) => api.get('/admin/users', { params }),
  updateUser: (id, data) => api.put(`/admin/users/${id}`, data),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),
  
  // الإعدادات
  getSettings: () => api.get('/admin/settings'),
  updateSettings: (data) => api.put('/admin/settings', data),
  
  // المحتوى
  getContent: (key) => api.get(`/admin/content/${key}`),
  updateContent: (key, data) => api.put(`/admin/content/${key}`, data),
};


const categoriesAPI = {
  getAll: (params) => api.get('/categories', { params }),
  getById: (id) => api.get(`/categories/${id}`),
  create: (data) => api.post('/categories', data),
  update: (id, data) => api.put(`/categories/${id}`, data),
  delete: (id) => api.delete(`/categories/${id}`),
};

const cartAPI = {
  get: () => api.get('/cart'),
  addItem: (productId, quantity = 1) => api.post('/cart/items', { productId, quantity }),
  updateItem: (productId, quantity) => api.put(`/cart/items/${productId}`, { quantity }),
  removeItem: (productId) => api.delete(`/cart/items/${productId}`),
  clear: () => api.delete('/cart'),
};

const addressesAPI = {
  getMyAddresses: () => api.get('/addresses'),
  getById: (id) => api.get(`/addresses/${id}`),
  create: (data) => api.post('/addresses', data),
  update: (id, data) => api.put(`/addresses/${id}`, data),
  delete: (id) => api.delete(`/addresses/${id}`),
  setDefault: (id) => api.put(`/addresses/${id}/set-default`),
};

const reviewsAPI = {
  getAll: (params) => api.get('/reviews', { params }),
  getByProduct: (productId) => api.get(`/reviews/product/${productId}`),
  getByPharmacy: (pharmacyId) => api.get(`/reviews/pharmacy/${pharmacyId}`),
  create: (data) => api.post('/reviews', data),
  update: (id, data) => api.put(`/reviews/${id}`, data),
  delete: (id) => api.delete(`/reviews/${id}`),
  reply: (id, reply) => api.post(`/reviews/${id}/reply`, { reply }),
};

const notificationsAPI = {
  getAll: (params) => api.get('/notifications', { params }),
  getUnreadCount: () => api.get('/notifications/unread-count'),
  markAsRead: (id) => api.put(`/notifications/${id}/read`),
  markAllAsRead: () => api.put('/notifications/mark-all-read'),
  delete: (id) => api.delete(`/notifications/${id}`),
};

const searchAPI = {
  products: (query, filters = {}) => api.get('/search/products', { 
    params: { q: query, ...filters } 
  }),
  pharmacies: (query, filters = {}) => api.get('/search/pharmacies', { 
    params: { q: query, ...filters } 
  }),
  autocomplete: (query) => api.get('/search/autocomplete', { params: { q: query } }),
};



export {
  authAPI,
  pharmaciesAPI,
  productsAPI,
  ordersAPI,
  adminAPI,
  categoriesAPI,
  cartAPI,
  addressesAPI,
  reviewsAPI,
  notificationsAPI,
  searchAPI,
  usersAPI,
};