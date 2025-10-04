import axios, { AxiosError, AxiosRequestConfig } from 'axios';
import ENV from '../config/constant';
import { errorHandler } from './errorHandler';
import { tokenManager } from './tokenManager';
import { ApiError } from '../types/errors';

console.log('🚀 Creating API instance with baseURL:', ENV.BASE_URL);

const api = axios.create({
  baseURL: ENV.BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
  withCredentials: true,
});

console.log('✅ API instance created. BaseURL:', api.defaults.baseURL);

api.interceptors.request.use(async config => {
  // Get a valid token (will refresh if needed)
  try {
    const token = await tokenManager.getValidAccessToken();
    if (token) {
      config.headers = config.headers ?? {};
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch (error) {
    console.warn('Failed to get valid access token:', error);
    // Continue with request without token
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
  async (error: AxiosError<unknown>) => {
    // Extend the request type with a _retry flag to avoid using `any`
    type RetryableRequest = AxiosRequestConfig & { _retry?: boolean };
    const originalRequest = error.config as RetryableRequest;

    // Check if this is a 401 error and we haven't already tried to refresh
    if (error.response?.status === 401 && originalRequest && !originalRequest._retry) {
      // Mark this request as retried to prevent infinite loops
      originalRequest._retry = true;

      try {
        // Attempt to refresh the token
        const newToken = await tokenManager.handle401Response();

        if (newToken) {
          // Update the authorization header and retry the request
          originalRequest.headers = originalRequest.headers || {};
          originalRequest.headers.Authorization = `Bearer ${newToken}`;

          // Retry the original request with new token
          return api(originalRequest);
        }
      } catch (refreshError) {
        console.error('Token refresh failed during 401 handling:', refreshError);
        // Fall through to normal error handling
      }
    }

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
      error.config?.url?.includes('/auth/partner/verify-email') ||
      error.config?.url?.includes('/auth/refresh'); // Don't auto-handle refresh errors

    // Use the centralized error handler
    const apiError: ApiError = errorHandler.handleApiError(error, {
      showToast: !isManualErrorHandling, // Don't show automatic toast for auth errors we handle manually
      logError: true,
      redirectOnAuthError: false, // We handle auth errors with token refresh now
    });

    return Promise.reject(apiError);
  }
);

export default api;
