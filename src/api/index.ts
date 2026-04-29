import axios from 'axios';
import { API_URL } from '../config/env';

// Extend axios config to include metadata
declare module 'axios' {
  interface InternalAxiosRequestConfig {
    metadata?: {
      startTime: number;
    };
  }
}

const cleanApiUrl = API_URL?.replace(/\/api\/v1\/?$/, '') || API_URL;

// Request cache for deduplication
const requestCache = new Map<string, Promise<any>>();

export const api = axios.create({
  baseURL: cleanApiUrl + '/api/v1',
  timeout: 10000, // 10 second timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const lang = localStorage.getItem('lang') || 'ru';
  config.headers['Accept-Language'] = lang;
  
  // Add request timestamp for monitoring
  (config as any).metadata = { startTime: Date.now() };
  
  return config;
});

api.interceptors.response.use(
  (response) => {
    // Log request duration for monitoring
    const duration = Date.now() - ((response.config as any).metadata?.startTime || 0);
    if (duration > 3000) {
      console.warn(`Slow API request: ${response.config.url} took ${duration}ms`);
    }
    return response;
  },
  (error) => {
    const apiError: ApiError = {
      url: error.config?.url || '',
      status: error.response?.status || 0,
      message: error.message || 'Unknown error',
      duration: Date.now() - ((error.config as any)?.metadata?.startTime || 0),
    };
    return Promise.reject(apiError);
  }
);

export interface ApiError {
  url: string;
  status: number;
  message: string;
  duration?: number;
}

// Request deduplication helper
const deduplicateRequest = <T>(key: string, requestFn: () => Promise<T>): Promise<T> => {
  if (requestCache.has(key)) {
    return requestCache.get(key) as Promise<T>;
  }
  
  const promise = requestFn().finally(() => {
    // Clean up cache after request completes
    setTimeout(() => requestCache.delete(key), 100);
  });
  
  requestCache.set(key, promise);
  return promise;
};

export const apiClient = {
  client: api,
  get: <T>(url: string, params?: any) => {
    const cacheKey = `GET-${url}-${JSON.stringify(params || {})}`;
    return deduplicateRequest(cacheKey, () => api.get<T>(url, { params }));
  },
  post: <T>(url: string, data?: any) => api.post<T>(url, data),
};

export default apiClient;

