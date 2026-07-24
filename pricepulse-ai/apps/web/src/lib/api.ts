import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('accessToken');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('refreshToken');
        if (!refreshToken) {
          throw new Error('No refresh token');
        }

        const response = await axios.post(`${API_URL}/auth/refresh`, { refreshToken });
        const { accessToken, refreshToken: newRefreshToken } = response.data;

        localStorage.setItem('accessToken', accessToken);
        localStorage.setItem('refreshToken', newRefreshToken);

        originalRequest.headers.Authorization = `Bearer ${accessToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export const authApi = {
  register: (data: { email: string; password: string; name?: string }) =>
    api.post('/auth/register', data),
  login: (data: { email: string; password: string }) =>
    api.post('/auth/login', data),
  logout: () => api.post('/auth/logout'),
  refresh: (data: { refreshToken: string }) =>
    api.post('/auth/refresh', data),
};

export const productsApi = {
  search: (params: any) => api.get('/products', { params }),
  getById: (id: string) => api.get(`/products/${id}`),
  getPriceHistory: (id: string) => api.get(`/products/${id}/price-history`),
  getSimilar: (id: string) => api.get(`/products/${id}/similar`),
};

export const watchlistApi = {
  getAll: () => api.get('/watchlist'),
  create: (data: { name?: string; isPublic?: boolean }) =>
    api.post('/watchlist', data),
  addItem: (watchlistId: string, productId: string, targetPrice?: number) =>
    api.post(`/watchlist/${watchlistId}/items`, { productId, targetPrice }),
  removeItem: (watchlistId: string, itemId: string) =>
    api.delete(`/watchlist/${watchlistId}/items/${itemId}`),
};

export const dealsApi = {
  getAll: (params?: any) => api.get('/deals', { params }),
  getFlashSales: () => api.get('/deals/flash-sales'),
  getById: (id: string) => api.get(`/deals/${id}`),
};

export const couponsApi = {
  getAll: (params?: any) => api.get('/coupons', { params }),
  getByStore: (storeId: string) => api.get(`/coupons/store/${storeId}`),
};

export const storesApi = {
  getAll: () => api.get('/stores'),
  getById: (id: string) => api.get(`/stores/${id}`),
  getProducts: (id: string, params?: any) =>
    api.get(`/stores/${id}/products`, { params }),
};

export const categoriesApi = {
  getAll: () => api.get('/categories'),
  getById: (id: string) => api.get(`/categories/${id}`),
  getProducts: (id: string, params?: any) =>
    api.get(`/categories/${id}/products`, { params }),
};

export const notificationsApi = {
  getAll: (params?: any) => api.get('/notifications', { params }),
  markAsRead: (id: string) => api.patch(`/notifications/${id}/read`),
  markAllAsRead: () => api.patch('/notifications/read-all'),
};

export const userApi = {
  getProfile: () => api.get('/user/profile'),
  updateProfile: (data: any) => api.patch('/user/profile', data),
  getSubscription: () => api.get('/user/subscription'),
  upgradeSubscription: (plan: 'PRO' | 'BUSINESS') =>
    api.post('/user/subscription/upgrade', { plan }),
};

export const analyticsApi = {
  getDashboard: () => api.get('/analytics/dashboard'),
  getTrending: () => api.get('/analytics/trending'),
  getTopStores: () => api.get('/analytics/top-stores'),
};
