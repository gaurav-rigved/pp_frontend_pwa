import api from '@/utils/api';
import { authApiEndpoints } from '@/api/auth';

export interface AdminLoginRequest {
  email: string;
  password: string;
}

export interface AdminLoginResponse {
  user: {
    userId: string;
    email: string;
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

export interface AdminApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
}

export interface AdminRefreshTokenRequest {
  refreshToken: string;
}

export interface AdminRefreshTokenResponse {
  accessToken: string;
  expiresIn: string;
}

export interface AdminChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}

export interface AdminProfileResponse {
  user: {
    userId: string;
    email: string;
    firstName: string;
    lastName: string;
    fullName: string;
    userType: string;
    isActive: boolean;
    lastLogin: string;
  };
}

export const adminAuthService = {
  async login(email: string, password: string): Promise<AdminApiResponse<AdminLoginResponse>> {
    const response = await api.post(authApiEndpoints.adminLogin, { email, password });
    return response as unknown as AdminApiResponse<AdminLoginResponse>;
  },

  async refreshToken(refreshToken: string): Promise<AdminApiResponse<AdminRefreshTokenResponse>> {
    const response = await api.post(authApiEndpoints.adminRefresh, { refreshToken });
    return response as unknown as AdminApiResponse<AdminRefreshTokenResponse>;
  },

  async logout(refreshToken: string): Promise<AdminApiResponse> {
    const response = await api.post(authApiEndpoints.adminLogout, { refreshToken });
    return response as unknown as AdminApiResponse;
  },

  async changePassword(currentPassword: string, newPassword: string): Promise<AdminApiResponse> {
    const response = await api.post(authApiEndpoints.adminChangePassword, {
      currentPassword,
      newPassword,
    });
    return response as unknown as AdminApiResponse;
  },

  async getProfile(): Promise<AdminApiResponse<AdminProfileResponse>> {
    const response = await api.get(authApiEndpoints.adminProfile);
    return response as unknown as AdminApiResponse<AdminProfileResponse>;
  },
};
