import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { LoginSchema, type LoginFormData } from '../types/login';
import { authService } from '../services/auth.service';
import { ApiError } from '@/types/errors';
import { formatMobileWithCountryCode } from '@/utils/phoneUtils';
import { useAuthStore } from '@/store/useAuthStore';

export const useLogin = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const authStore = useAuthStore();

  const [stage, setStage] = useState<'mobile' | 'otp'>('mobile');
  const [data, setData] = useState<LoginFormData>({ mobile: '', otp: '' });
  const [errors, setErrors] = useState<Partial<Record<keyof LoginFormData, string>>>({});
  const [apiErrors, setApiErrors] = useState<{
    requestOtp?: string;
    verifyOtp?: string;
    resendOtp?: string;
  }>({});
  const [resendTimer, setResendTimer] = useState(0);

  const MobileSchema = LoginSchema.pick({ mobile: true });
  const OtpSchema = LoginSchema.pick({ otp: true });

  const validate = (mode: 'mobile' | 'otp') => {
    if (mode === 'mobile') {
      const parsed = MobileSchema.safeParse({ mobile: data.mobile });
      if (parsed.success) {
        setErrors(e => ({ ...e, mobile: undefined }));
        return true;
      }
      const flat = parsed.error.flatten();
      setErrors(e => ({ ...e, mobile: flat.fieldErrors.mobile?.[0] }));
      return false;
    } else {
      const parsed = OtpSchema.safeParse({ otp: data.otp });
      if (parsed.success) {
        setErrors(e => ({ ...e, otp: undefined }));
        return true;
      }
      const flat = parsed.error.flatten();
      setErrors(e => ({ ...e, otp: flat.fieldErrors.otp?.[0] }));
      return false;
    }
  };

  // Request OTP mutation
  const requestOtpMutation = useMutation({
    mutationKey: ['auth', 'requestOtp'],
    mutationFn: (mobile: string) => authService.requestOtp(mobile),
    onSuccess: () => {
      // Clear any previous API errors
      setApiErrors(prev => ({ ...prev, requestOtp: undefined }));
      // Always proceed to OTP screen if we get here (onSuccess means no error)
      setStage('otp');
      setResendTimer(30); // Start 30 second timer
      // Start countdown timer
      const timer = setInterval(() => {
        setResendTimer(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    },
    onError: (error: ApiError) => {
      // Set inline error message
      setApiErrors(prev => ({
        ...prev,
        requestOtp:
          error.message || 'Unable to send OTP. Please verify your mobile number and try again.',
      }));
    },
  });

  // Verify OTP mutation
  const verifyOtpMutation = useMutation({
    mutationKey: ['auth', 'verifyOtp'],
    mutationFn: ({ mobile, otp }: { mobile: string; otp: string }) =>
      authService.verifyOtp(mobile, otp),
    onSuccess: response => {
      if (response.success && response.data) {
        // Clear any previous API errors
        setApiErrors(prev => ({ ...prev, verifyOtp: undefined }));

        // Set auth data in store
        authStore.setToken(response.data.accessToken);
        authStore.setUser({
          id: response.data.user.userId,
          name: response.data.user.fullName,
          email: response.data.user.email,
          role: response.data.user.userType,
          isAdmin: response.data.user.userType === 'ADMIN',
        });

        // Redirect to the page they were trying to access, or home
        const from = location.state?.from?.pathname || '/';
        navigate(from, { replace: true });
      }
    },
    onError: (error: ApiError) => {
      // Set inline error message
      setApiErrors(prev => ({
        ...prev,
        verifyOtp:
          error.message || 'Verification unsuccessful. Please check your OTP and try again.',
      }));
    },
  });

  // Resend OTP mutation
  const resendOtpMutation = useMutation({
    mutationKey: ['auth', 'resendOtp'],
    mutationFn: (mobile: string) => authService.requestOtp(mobile),
    onSuccess: response => {
      if (response.success) {
        // Clear any previous API errors
        setApiErrors(prev => ({ ...prev, resendOtp: undefined }));
        setResendTimer(30); // Reset timer
        const timer = setInterval(() => {
          setResendTimer(prev => {
            if (prev <= 1) {
              clearInterval(timer);
              return 0;
            }
            return prev - 1;
          });
        }, 1000);
      }
    },
    onError: (error: ApiError) => {
      // Set inline error message
      setApiErrors(prev => ({
        ...prev,
        resendOtp: error.message || 'Unable to resend OTP. Please try again in a moment.',
      }));
    },
  });

  const requestOtp = (mobileWithCountryCode?: string) => {
    const ok = validate('mobile');
    if (!ok) return;
    // Use provided mobile with country code or format with +91 prefix
    const mobileToSend = mobileWithCountryCode || formatMobileWithCountryCode(data.mobile);
    requestOtpMutation.mutate(mobileToSend);
  };

  const verifyOtp = () => {
    const ok = validate('otp');
    if (!ok) return;
    // Send mobile number with +91 prefix to backend
    const mobileWithCountryCode = formatMobileWithCountryCode(data.mobile);
    verifyOtpMutation.mutate({ mobile: mobileWithCountryCode, otp: data.otp });
  };

  const handleResendOtp = () => {
    // Send mobile number with +91 prefix to backend
    const mobileWithCountryCode = formatMobileWithCountryCode(data.mobile);
    resendOtpMutation.mutate(mobileWithCountryCode);
  };

  const handleBackToMobile = () => {
    setStage('mobile');
    setData(prev => ({ ...prev, otp: '' })); // Clear OTP when going back
  };

  const clearApiErrors = () => {
    setApiErrors({});
  };

  return {
    stage,
    data,
    setData,
    errors,
    apiErrors,
    clearApiErrors,
    validate,
    resendTimer,
    requestOtp,
    verifyOtp,
    handleResendOtp,
    handleBackToMobile,
    // Mutation states
    requestOtpMutation,
    verifyOtpMutation,
    resendOtpMutation,
  };
};
