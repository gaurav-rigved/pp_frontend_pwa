import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { LoginSchema, type LoginFormData } from "../types/login";
import { authService } from "../services/auth.service";
import { useAuthStore } from "@/store/useAuthStore";
import { useToast } from "@/hooks/useToast";
import { ApiError } from "@/types/errors";

export const useLogin = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { setToken } = useAuthStore();
    const { toast } = useToast();

    const [stage, setStage] = useState<"mobile" | "otp">("mobile");
    const [data, setData] = useState<LoginFormData>({ mobile: "", otp: "" });
    const [errors, setErrors] = useState<Partial<Record<keyof LoginFormData, string>>>({});
    const [resendTimer, setResendTimer] = useState(0);

    const MobileSchema = LoginSchema.pick({ mobile: true });
    const OtpSchema = LoginSchema.pick({ otp: true });

    const validate = (mode: "mobile" | "otp") => {
        if (mode === "mobile") {
            const parsed = MobileSchema.safeParse({ mobile: data.mobile });
            if (parsed.success) {
                setErrors((e) => ({ ...e, mobile: undefined }));
                return true;
            }
            const flat = parsed.error.flatten();
            setErrors((e) => ({ ...e, mobile: flat.fieldErrors.mobile?.[0] }));
            return false;
        } else {
            const parsed = OtpSchema.safeParse({ otp: data.otp });
            if (parsed.success) {
                setErrors((e) => ({ ...e, otp: undefined }));
                return true;
            }
            const flat = parsed.error.flatten();
            setErrors((e) => ({ ...e, otp: flat.fieldErrors.otp?.[0] }));
            return false;
        }
    };

    // Request OTP mutation
    const requestOtpMutation = useMutation({
        mutationKey: ['auth', 'requestOtp'],
        mutationFn: (mobile: string) => authService.requestOtp(mobile),
        onSuccess: (response) => {
            if (response.success) {
                setStage("otp");
                setResendTimer(30); // Start 30 second timer
                toast.success("OTP sent successfully", {
                    description: "Please check your mobile for the verification code"
                });
                // Start countdown timer
                const timer = setInterval(() => {
                    setResendTimer((prev) => {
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
            // Error handling is already done by the API interceptor
            // This is just for any additional component-specific handling
            console.error('Request OTP error:', error);
        },
    });

    // Verify OTP mutation
    const verifyOtpMutation = useMutation({
        mutationKey: ['auth', 'verifyOtp'],
        mutationFn: ({ mobile, otp }: { mobile: string; otp: string }) =>
            authService.verifyOtp(mobile, otp),
        onSuccess: (response) => {
            if (response.success && response.data) {
                setToken(response.data.token);
                toast.success("Login successful", {
                    description: "Welcome to EduFund Partner Portal"
                });
                // Redirect to the page they were trying to access, or home
                const from = location.state?.from?.pathname || "/";
                navigate(from, { replace: true });
            }
        },
        onError: (error: ApiError) => {
            // Error handling is already done by the API interceptor
            console.error('Verify OTP error:', error);
        },
    });

    // Resend OTP mutation
    const resendOtpMutation = useMutation({
        mutationKey: ['auth', 'resendOtp'],
        mutationFn: (mobile: string) => authService.requestOtp(mobile),
        onSuccess: (response) => {
            if (response.success) {
                setResendTimer(30); // Reset timer
                toast.success("OTP resent successfully", {
                    description: "Please check your mobile for the new verification code"
                });
                const timer = setInterval(() => {
                    setResendTimer((prev) => {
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
            // Error handling is already done by the API interceptor
            console.error('Resend OTP error:', error);
        },
    });

    const requestOtp = () => {
        const ok = validate("mobile");
        if (!ok) return;
        requestOtpMutation.mutate(data.mobile);
    };

    const verifyOtp = () => {
        const ok = validate("otp");
        if (!ok) return;
        verifyOtpMutation.mutate({ mobile: data.mobile, otp: data.otp });
    };

    const handleResendOtp = () => {
        resendOtpMutation.mutate(data.mobile);
    };

    return {
        stage,
        data,
        setData,
        errors,
        validate,
        resendTimer,
        requestOtp,
        verifyOtp,
        handleResendOtp,
        // Mutation states
        requestOtpMutation,
        verifyOtpMutation,
        resendOtpMutation,
    };
};
