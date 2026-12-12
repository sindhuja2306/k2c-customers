import axios, { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import { APP_CONFIG } from '../constants/config';
import { storageService } from './storageService';

export interface ApiErrorResponse {
  message: string;
  code?: string;
  status?: number;
  details?: Record<string, any>;
}

export class ApiServiceError extends Error {
  status?: number;
  code?: string;
  details?: Record<string, any>;

  constructor(message: string, status?: number, code?: string, details?: Record<string, any>) {
    super(message);
    this.name = 'ApiServiceError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export const createApiClient = (): AxiosInstance => {
  const instance = axios.create({
    baseURL: APP_CONFIG.apiBaseUrl,
    timeout: APP_CONFIG.apiTimeoutMs,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      'X-Client-App': 'K2C-Customer-Mobile',
    },
  });

  // Inject authentication token
  instance.interceptors.request.use(
    async (config: InternalAxiosRequestConfig) => {
      const token = await storageService.getSecureItem('auth_token');
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  // Response interceptor for consistent error normalization
  instance.interceptors.response.use(
    (response) => response,
    (error: AxiosError<{ message?: string; detail?: any }>) => {
      let errorMessage = 'Network request failed. Please check your internet connection.';
      let statusCode = error.response?.status;
      let errorCode = error.code;
      let details = error.response?.data?.detail;

      if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (typeof error.response?.data?.detail === 'string') {
        errorMessage = error.response.data.detail;
      } else if (Array.isArray(error.response?.data?.detail)) {
        errorMessage = error.response.data.detail.map((d: any) => d.msg).join(', ');
      } else if (error.code === 'ECONNABORTED') {
        errorMessage = 'Server response timed out. Please try again.';
      } else if (statusCode === 401) {
        errorMessage = 'Your session has expired. Please log in again.';
      } else if (statusCode === 403) {
        errorMessage = 'You do not have permission to perform this action.';
      } else if (statusCode === 404) {
        errorMessage = 'Requested produce or resource was not found.';
      }

      return Promise.reject(new ApiServiceError(errorMessage, statusCode, errorCode, details));
    }
  );

  return instance;
};

export const apiClient = createApiClient();
