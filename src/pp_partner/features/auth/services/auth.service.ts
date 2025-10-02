import api from '../../../utils/api';
import { authApiEndpoints } from '../../../api/auth';

export interface RequestOtpRequest {
  mobile: string;
}

export interface VerifyOtpRequest {
  mobile: string;
  otp: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  code?: string;
  data?: T;
}

export interface AuthTokenResponse {
  user: {
    userId: string;
    email: string;
    mobile: string;
    username: string;
    firstName: string;
    lastName: string;
    fullName: string;
    userType: string;
    lastLogin: string;
  };
  accessToken: string;
  refreshToken: string;
  expiresIn: string;
  loginMethod: string;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

export interface RefreshTokenResponse {
  accessToken: string;
  refreshToken: string;
  expiresIn: string;
}

export const authService = {
  async requestOtp(mobile: string): Promise<ApiResponse> {
    const response = await api.post(authApiEndpoints.requestOtp, { mobile });
    return response as unknown as ApiResponse;
  },

  async verifyOtp(mobile: string, otp: string): Promise<ApiResponse<AuthTokenResponse>> {
    const response = await api.post(authApiEndpoints.verifyOtp, { mobile, otp });
    return response as unknown as ApiResponse<AuthTokenResponse>;
  },

  async requestMobileOtp(mobile: string): Promise<ApiResponse> {
    const response = await api.post(authApiEndpoints.requestMobileOtp, { mobile });
    return response as unknown as ApiResponse;
  },

  async verifyMobile(mobile: string, otp: string): Promise<ApiResponse> {
    const response = await api.post(authApiEndpoints.verifyMobile, { mobile, otp });
    return response as unknown as ApiResponse;
  },

  async requestEmailOtp(email: string): Promise<ApiResponse> {
    const response = await api.post(authApiEndpoints.requestEmailOtp, { email });
    return response as unknown as ApiResponse;
  },

  async verifyEmail(email: string, otp: string): Promise<ApiResponse> {
    const response = await api.post(authApiEndpoints.verifyEmail, { email, otp });
    return response as unknown as ApiResponse;
  },

  async refreshToken(refreshToken: string): Promise<ApiResponse<RefreshTokenResponse>> {
    const response = await api.post(authApiEndpoints.refresh, { refreshToken });
    return response as unknown as ApiResponse<RefreshTokenResponse>;
  },

  async logout(): Promise<ApiResponse> {
    const response = await api.post(authApiEndpoints.logout);
    return response as unknown as ApiResponse;
  },

  async verifyToken(token: string): Promise<ApiResponse> {
    const response = await api.post(authApiEndpoints.verifyToken, { token });
    return response as unknown as ApiResponse;
  },
};
