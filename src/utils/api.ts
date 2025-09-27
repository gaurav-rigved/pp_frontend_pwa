import axios, { AxiosError } from "axios";
import ENV from "../config/constant";
import { useAuthStore } from "@/store/useAuthStore";
import { errorHandler } from "./errorHandler";
import { ApiError } from "@/types/errors";

console.log('🚀 Creating API instance with baseURL:', ENV.BASE_URL);

const api = axios.create({
  baseURL: ENV.BASE_URL,
  headers: { "Content-Type": "application/json" },
  timeout: 15000,
  withCredentials: true,
});

console.log('✅ API instance created. BaseURL:', api.defaults.baseURL);

api.interceptors.request.use((config) => {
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
  (response) => {
    // If API wraps payload: { data, message }
    if (response && typeof response.data === "object" && response.data !== null) {
      if (Object.prototype.hasOwnProperty.call(response.data, "data")) {
        return response.data.data;
      }
    }
    return response.data;
  },
  (error: AxiosError<unknown>) => {
    // Use the centralized error handler
    const apiError = errorHandler.handleApiError(error, {
      showToast: true,
      logError: true,
      redirectOnAuthError: true,
    });
    
    return Promise.reject(apiError);
  }
);

export default api;
