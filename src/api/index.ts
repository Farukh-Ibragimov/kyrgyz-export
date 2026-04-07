import axios from 'axios';
import { API_URL } from '../config/env';

// Prevent duplicate /api/v1 in URL
const cleanApiUrl = API_URL?.replace(/\/api\/v1\/?$/, '') || API_URL;
export const api = axios.create({
  baseURL: cleanApiUrl + '/api/v1',
});

api.interceptors.request.use((config) => {
  const lang = localStorage.getItem('lang') || 'ru';
  config.headers['Accept-Language'] = lang;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const apiError: ApiError = {
      url: error.config?.url || '',
      status: error.response?.status || 0,
      message: error.message || 'Unknown error',
    };
    console.error('[API Error]:', apiError);
    return Promise.reject(apiError);
  }
);

export interface ApiError {
  url: string;
  status: number;
  message: string;
}

export const apiClient = {
  client: api,
  get: <T>(url: string, params?: any) => api.get<T>(url, { params }),
  post: <T>(url: string, data?: any) => api.post<T>(url, data),
};

export default apiClient;

