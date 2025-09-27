import api from "@/utils/api";
import { authApiEndpoints } from "@/api/auth";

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

export const authService = {
  async requestOtp(mobile: string): Promise<ApiResponse> {
    const response = await api.post(
      authApiEndpoints.requestOtp,
      { mobile }
    );
    return response as unknown as ApiResponse;
  },

  async verifyOtp(mobile: string, otp: string): Promise<ApiResponse<AuthTokenResponse>> {
    const response = await api.post(
      authApiEndpoints.verifyOtp,
      { mobile, otp }
    );
    return response as unknown as ApiResponse<AuthTokenResponse>;
  },
};
