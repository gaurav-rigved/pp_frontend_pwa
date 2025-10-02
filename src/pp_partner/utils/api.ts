import axios, { AxiosError } from 'axios';
import ENV from '../config/constant';
import { useAuthStore } from '../store/useAuthStore';
import { errorHandler } from './errorHandler';
import { ApiError } from '../types/errors';
import { syncAuthStores } from './authSync';

console.log('🚀 Creating API instance with baseURL:', ENV.BASE_URL);

const api = axios.create({
  baseURL: ENV.BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
  withCredentials: true,
});

console.log('✅ API instance created. BaseURL:', api.defaults.baseURL);

// Queue to store failed requests during token refresh
let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (error: unknown) => void;
}> = [];

// Process queued requests after token refresh
const processQueue = (error: unknown, token: string | null = null) => {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) {
      reject(error);
    } else if (token) {
      resolve(token);
    }
  });

  failedQueue = [];
};

api.interceptors.request.use(config => {
  // Access token from Zustand store if available (without React hooks)
  try {
    const token = useAuthStore.getState().accessToken;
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
  async (error: AxiosError<unknown>) => {
    const originalRequest = error.config as typeof error.config & { _retry?: boolean };

    // Handle 401 Unauthorized errors
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      const authStore = useAuthStore.getState();

      // If we're already refreshing tokens, wait for the result
      if (authStore.isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then(token => {
            if (originalRequest.headers) {
              originalRequest.headers.Authorization = `Bearer ${token}`;
            }
            return api(originalRequest);
          })
          .catch(err => {
            return Promise.reject(err);
          });
      }

      // If we have a refresh token, try to refresh
      if (authStore.refreshToken) {
        authStore.setIsRefreshing(true);

        try {
          const response = await axios.post(`${ENV.BASE_URL}/auth/refresh`, {
            refreshToken: authStore.refreshToken,
          });

          if (response.data.success && response.data.data) {
            const { accessToken, refreshToken } = response.data.data;

            // Update tokens in store
            authStore.setTokens({
              accessToken,
              refreshToken,
              expiresIn: response.data.data.expiresIn || '15m',
            });

            // Process queued requests
            processQueue(null, accessToken);

            // Retry the original request
            if (originalRequest.headers) {
              originalRequest.headers.Authorization = `Bearer ${accessToken}`;
            }
            return api(originalRequest);
          } else {
            throw new Error('Failed to refresh token');
          }
        } catch (refreshError) {
          // Refresh failed, logout user using sync utility
          syncAuthStores.clearAuthData();
          processQueue(refreshError);

          // Redirect to login if not already on auth page
          if (!window.location.pathname.includes('/auth/')) {
            window.location.href = '/auth/login';
          }

          return Promise.reject(refreshError);
        } finally {
          authStore.setIsRefreshing(false);
        }
      } else {
        // No refresh token, logout user using sync utility
        syncAuthStores.clearAuthData();

        // Redirect to login if not already on auth page
        if (!window.location.pathname.includes('/auth/')) {
          window.location.href = '/auth/login';
        }
      }
    }

    // Check if this is an OTP-related error (but allow registration errors to show toasts)
    const isOtpError =
      error.config?.url?.includes('/auth/partner/request-otp') ||
      error.config?.url?.includes('/auth/partner/verify-otp') ||
      error.config?.url?.includes('/auth/partner/request-mobile-otp') ||
      error.config?.url?.includes('/auth/partner/verify-mobile') ||
      error.config?.url?.includes('/auth/partner/request-email-otp') ||
      error.config?.url?.includes('/auth/partner/verify-email');

    // Use the centralized error handler
    const apiError: ApiError = errorHandler.handleApiError(error, {
      showToast: !isOtpError, // Don't show automatic toast for OTP errors, but show for registration errors
      logError: true,
      redirectOnAuthError: false, // We handle auth errors above
    });

    return Promise.reject(apiError);
  }
);

export default api;
