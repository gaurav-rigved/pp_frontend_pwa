import axios, { AxiosError } from 'axios';
import ENV from '../config/constant';
import { useAuthStore } from '../store/useAuthStore';
import { errorHandler } from './errorHandler';
import { ApiError } from '../types/errors';

console.log('🚀 Creating API instance with baseURL:', ENV.BASE_URL);

const api = axios.create({
  baseURL: ENV.BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
  withCredentials: true,
});

console.log('✅ API instance created. BaseURL:', api.defaults.baseURL);

api.interceptors.request.use(config => {
  // Access token from Zustand store if available (without React hooks)
  try {
    const token = useAuthStore.getState().token;
    if (token) {
      config.headers = config.headers ?? {};
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch {
    // ignore errors
  }
  return config;
});

api.interceptors.response.use(
  response => {
    // For auth endpoints, return the full response structure
    // For other endpoints, extract data if wrapped
    if (response && typeof response.data === 'object' && response.data !== null) {
      // Check if this is an auth endpoint
      const isAuthEndpoint = response.config.url?.includes('/auth/');

      if (isAuthEndpoint) {
        // For auth endpoints, return the full response structure
        return response.data;
      } else if (Object.prototype.hasOwnProperty.call(response.data, 'data')) {
        // For other endpoints, extract data if wrapped
        return response.data.data;
      }
    }
    return response.data;
  },
  (error: AxiosError<unknown>) => {
    // Check if this is an auth-related error where we want to handle errors manually
    const isManualErrorHandling =
      error.config?.url?.includes('/auth/partner/register') ||
      error.config?.url?.includes('/auth/partner/edit-phone') ||
      error.config?.url?.includes('/auth/partner/edit-email') ||
      error.config?.url?.includes('/auth/partner/request-otp') ||
      error.config?.url?.includes('/auth/partner/verify-otp') ||
      error.config?.url?.includes('/auth/partner/request-mobile-otp') ||
      error.config?.url?.includes('/auth/partner/verify-mobile') ||
      error.config?.url?.includes('/auth/partner/request-email-otp') ||
      error.config?.url?.includes('/auth/partner/verify-email');

    // Use the centralized error handler
    const apiError: ApiError = errorHandler.handleApiError(error, {
      showToast: !isManualErrorHandling, // Don't show automatic toast for auth errors we handle manually
      logError: true,
      redirectOnAuthError: true,
    });

    return Promise.reject(apiError);
  }
);

export default api;
