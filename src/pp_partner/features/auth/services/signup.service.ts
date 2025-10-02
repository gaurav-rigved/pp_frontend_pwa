import api from '../../../../utils/api';
import { authApiEndpoints } from '../../../../api/auth';

export interface SignupRequest {
  email: string;
  mobile: string;
  username: string;
  firstName: string;
  lastName: string;
  deviceId: string;
}

export interface RequestMobileOtpRequest {
  mobile: string;
}

export interface VerifyMobileRequest {
  mobile: string;
  otp: string;
}

export interface RequestEmailOtpRequest {
  email: string;
}

export interface VerifyEmailRequest {
  email: string;
  otp: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  code?: string;
  data?: T;
  retryAfter?: number; // For rate limiting
}

export interface RegistrationErrorData {
  userId: string;
  email: string;
  mobile: string;
  firstName: string;
  lastName: string;
  verificationStatus: {
    isMobileVerified: boolean;
    isEmailVerified: boolean;
    isPartnerRegistered: boolean;
  };
  nextStep: string;
  registeredAt?: string;
  suggestion?: {
    recommendedFlow: string;
    existingEmail?: string;
    attemptedEmail?: string;
    emailMismatch?: boolean;
  };
}

export interface EditPhoneRequest {
  email: string;
  newMobile: string;
}

export interface EditEmailRequest {
  currentEmail: string;
  newEmail: string;
}

export interface EditResponse {
  email?: string;
  mobile?: string;
  otpTriggered: boolean;
  nextStep: string;
  otpData?: {
    expiresIn: number;
  };
}

export interface SignupResponse {
  userId: string;
  email: string;
  mobile: string;
  username: string;
  firstName: string;
  lastName: string;
  nextStep: string;
  nameUpdated?: boolean;
  verificationStatus: {
    isMobileVerified: boolean;
    isEmailVerified: boolean;
    isPartnerRegistered: boolean;
  };
}

export interface VerificationResponse {
  userId: string;
  nextStep: string;
  verificationStatus: {
    isMobileVerified: boolean;
    isEmailVerified: boolean;
    isPartnerRegistered: boolean;
  };
}

export interface CompleteRegistrationResponse {
  userId: string;
  partnerId: string;
  email: string;
  mobile: string;
  username: string;
  firstName: string;
  lastName: string;
  fullName: string;
  verificationStatus: {
    isMobileVerified: boolean;
    isEmailVerified: boolean;
    isPartnerRegistered: boolean;
  };
  nextStep: string;
}

export const signupService = {
  async signup(data: SignupRequest): Promise<ApiResponse<SignupResponse>> {
    const response = await api.post(authApiEndpoints.register, data);
    return response as unknown as ApiResponse<SignupResponse>;
  },

  async requestMobileOtp(mobile: string): Promise<ApiResponse> {
    const response = await api.post(authApiEndpoints.requestMobileOtp, { mobile });
    return response as unknown as ApiResponse;
  },

  async verifyMobileOtp(mobile: string, otp: string): Promise<ApiResponse<VerificationResponse>> {
    const response = await api.post(authApiEndpoints.verifyMobile, { mobile, otp });
    return response as unknown as ApiResponse<VerificationResponse>;
  },

  async requestEmailOtp(email: string): Promise<ApiResponse> {
    const response = await api.post(authApiEndpoints.requestEmailOtp, { email });
    return response as unknown as ApiResponse;
  },

  async verifyEmailOtp(
    email: string,
    otp: string
  ): Promise<ApiResponse<CompleteRegistrationResponse>> {
    const response = await api.post(authApiEndpoints.verifyEmail, { email, otp });
    return response as unknown as ApiResponse<CompleteRegistrationResponse>;
  },

  async editPhone(data: EditPhoneRequest): Promise<ApiResponse<EditResponse>> {
    const response = await api.post(authApiEndpoints.editPhone, data);
    return response as unknown as ApiResponse<EditResponse>;
  },

  async editEmail(data: EditEmailRequest): Promise<ApiResponse<EditResponse>> {
    const response = await api.post(authApiEndpoints.editEmail, data);
    return response as unknown as ApiResponse<EditResponse>;
  },
};
