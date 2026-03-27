import axios from 'axios';

// Use relative URL to go through Vite proxy (avoids CORS)
export const client = axios.create({
  baseURL: '/api/v1/',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

// Request interceptor
client.interceptors.response.use(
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
  client,
  get: <T>(url: string, params?: any) => client.get<T>(url, { params }),
  post: <T>(url: string, data?: any) => client.post<T>(url, data),
};

export default apiClient;
