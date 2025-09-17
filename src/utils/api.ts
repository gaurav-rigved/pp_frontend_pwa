import axios, { AxiosError } from "axios";
import ENV from "../config/constant";
import { useAuthStore } from "@/store/useAuthStore";

const api = axios.create({
  baseURL: ENV.BASE_URL,
  headers: { "Content-Type": "application/json" },
  timeout: 15000,
  withCredentials: true,
});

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
    const status = error.response?.status;
    const data = error.response?.data as { message?: string } | undefined;
    const message = data?.message ?? error.message ?? "Request failed";
    type NormalizedError = Error & { status?: number; raw?: unknown };
    const normalized: NormalizedError = Object.assign(new Error(message), {
      status,
      raw: error,
    });
    return Promise.reject(normalized);
  }
);

export default api;
