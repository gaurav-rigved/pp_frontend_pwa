import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { SignUpSchema, type SignUpFormData } from "../types/signup";
import { signupService } from "../services/signup.service";
import { useToast } from "@/hooks/useToast";
import { ApiError } from "@/types/errors";
import { formatMobileWithCountryCode } from "@/utils/phoneUtils";

export const useSignup = () => {
    const navigate = useNavigate();
    const { toast } = useToast();

    const [formData, setFormData] = useState<SignUpFormData>({
        firstName: "",
        lastName: "",
        mobileNumber: "",
        emailId: "",
        agreeToTerms: false,
    });
    const [errors, setErrors] = useState<Partial<Record<keyof SignUpFormData, string>>>({});
    const [userId, setUserId] = useState<string>("");
    const [mobileOtp, setMobileOtp] = useState("");
    const [emailOtp, setEmailOtp] = useState("");
    const [mobileVerified, setMobileVerified] = useState(false);
    const [emailVerified, setEmailVerified] = useState(false);
    const [isVerifying, setIsVerifying] = useState(false);
    const [isMobileVerifying, setIsMobileVerifying] = useState(false);
    const [showVerification, setShowVerification] = useState(false);

    const validateAll = (data: SignUpFormData) => {
        const result = SignUpSchema.safeParse(data);
        if (result.success) {
            setErrors({});
            return true;
        }
        const flat = result.error.flatten();
        setErrors({
            firstName: flat.fieldErrors.firstName?.[0],
            lastName: flat.fieldErrors.lastName?.[0],
            mobileNumber: flat.fieldErrors.mobileNumber?.[0],
            emailId: flat.fieldErrors.emailId?.[0],
            agreeToTerms: flat.fieldErrors.agreeToTerms?.[0],
        });
        return false;
    };

    const validateField = (field: keyof SignUpFormData) => {
        const result = SignUpSchema.pick({ [field]: true }).safeParse({ [field]: formData[field] });
        if (result.success) {
            setErrors(prev => ({ ...prev, [field]: undefined }));
            return true;
        }
        const error = result.error.flatten().fieldErrors[field]?.[0];
        setErrors(prev => ({ ...prev, [field]: error }));
        return false;
    };

    // Initial signup mutation
    const signupMutation = useMutation({
        mutationKey: ['auth', 'signup'],
        mutationFn: (data: SignUpFormData) => {
            const signupData = {
                email: data.emailId,
                mobile: formatMobileWithCountryCode(data.mobileNumber),
                username: `${data.firstName.toLowerCase()}${data.lastName.toLowerCase()}${Date.now()}`,
                firstName: data.firstName,
                lastName: data.lastName,
                deviceId: `web-${Date.now()}`,
            };
            return signupService.signup(signupData);
        },
        onSuccess: (response) => {
            if (response.success && response.data) {
                setUserId(response.data.userId);
                setShowVerification(true); // Only show verification step on successful registration
                toast.success("Registration initiated", {
                    description: "Please verify your mobile number first"
                });
                // Automatically request mobile OTP after successful registration
                const mobileWithCountryCode = formatMobileWithCountryCode(formData.mobileNumber);
                requestMobileOtpMutation.mutate(mobileWithCountryCode);
            }
        },
        onError: (error: ApiError) => {
            // The centralized error handler will show the appropriate toast
            // We just need to handle any additional logic here if needed
            console.error('Registration failed:', error);
            
            // Don't proceed to verification step if registration fails
            // The showVerification state will remain false
        },
    });

    // Request mobile OTP mutation
    const requestMobileOtpMutation = useMutation({
        mutationKey: ['auth', 'requestMobileOtp'],
        mutationFn: (mobile: string) => signupService.requestMobileOtp(mobile),
        onSuccess: (response) => {
            if (response.success) {
                toast.success("OTP sent successfully", {
                    description: "Please check your mobile for the verification code"
                });
            }
        },
        onError: (error: ApiError) => {
            if (error.message) {
                toast.error("OTP Request Failed", {
                    description: error.message
                });
            } else {
                toast.error("OTP Request Failed", {
                    description: "Please try again later"
                });
            }
        },
    });

    // Verify mobile OTP mutation
    const verifyMobileOtpMutation = useMutation({
        mutationKey: ['auth', 'verifyMobileOtp'],
        mutationFn: ({ mobile, otp }: { mobile: string; otp: string }) =>
            signupService.verifyMobileOtp(mobile, otp),
        onSuccess: (response) => {
            if (response.success && response.data) {
                setMobileVerified(true);
                toast.success("Mobile verified successfully", {
                    description: "Please verify your email address next"
                });
                // Automatically request email OTP after successful mobile verification
                requestEmailOtpMutation.mutate(formData.emailId);
            }
        },
        onError: (error: ApiError) => {
            if (error.message) {
                toast.error("Mobile Verification Failed", {
                    description: error.message
                });
            } else {
                toast.error("Mobile Verification Failed", {
                    description: "Please check your OTP and try again"
                });
            }
        },
    });

    // Request email OTP mutation
    const requestEmailOtpMutation = useMutation({
        mutationKey: ['auth', 'requestEmailOtp'],
        mutationFn: (email: string) => signupService.requestEmailOtp(email),
        onSuccess: (response) => {
            if (response.success) {
                toast.success("OTP sent successfully", {
                    description: "Please check your email for the verification code"
                });
            }
        },
        onError: (error: ApiError) => {
            if (error.message) {
                toast.error("OTP Request Failed", {
                    description: error.message
                });
            } else {
                toast.error("OTP Request Failed", {
                    description: "Please try again later"
                });
            }
        },
    });

    // Verify email OTP mutation
    const verifyEmailOtpMutation = useMutation({
        mutationKey: ['auth', 'verifyEmailOtp'],
        mutationFn: ({ email, otp }: { email: string; otp: string }) =>
            signupService.verifyEmailOtp(email, otp),
        onSuccess: (response) => {
            if (response.success && response.data) {
                setEmailVerified(true);
                toast.success("Registration completed successfully!", {
                    description: "Welcome to EduFund Partner Portal"
                });
                // Navigate to login after successful registration
                setTimeout(() => {
                    navigate('/login');
                }, 2000);
            }
        },
        onError: (error: ApiError) => {
            if (error.message) {
                toast.error("Email Verification Failed", {
                    description: error.message
                });
            } else {
                toast.error("Email Verification Failed", {
                    description: "Please check your OTP and try again"
                });
            }
        },
    });

    const handleSignup = () => {
        if (!validateAll(formData)) return;
        signupMutation.mutate(formData);
    };

    const handleRequestMobileOtp = () => {
        const mobileWithCountryCode = formatMobileWithCountryCode(formData.mobileNumber);
        requestMobileOtpMutation.mutate(mobileWithCountryCode);
    };

    const handleVerifyMobile = () => {
        if (mobileOtp.length !== 6) return;
        setIsMobileVerifying(true);
        const mobileWithCountryCode = formatMobileWithCountryCode(formData.mobileNumber);
        verifyMobileOtpMutation.mutate(
            { mobile: mobileWithCountryCode, otp: mobileOtp },
            {
                onSettled: () => setIsMobileVerifying(false),
            }
        );
    };

    const handleRequestEmailOtp = () => {
        requestEmailOtpMutation.mutate(formData.emailId);
    };

    const handleVerifyEmail = () => {
        if (emailOtp.length !== 6) return;
        setIsVerifying(true);
        verifyEmailOtpMutation.mutate(
            { email: formData.emailId, otp: emailOtp },
            {
                onSettled: () => setIsVerifying(false),
            }
        );
    };

    return {
        formData,
        setFormData,
        errors,
        validateField,
        validateAll,
        userId,
        mobileOtp,
        setMobileOtp,
        emailOtp,
        setEmailOtp,
        mobileVerified,
        emailVerified,
        isVerifying,
        isMobileVerifying,
        showVerification,
        handleSignup,
        handleRequestMobileOtp,
        handleVerifyMobile,
        handleRequestEmailOtp,
        handleVerifyEmail,
        signupMutation,
        requestMobileOtpMutation,
        verifyMobileOtpMutation,
        requestEmailOtpMutation,
        verifyEmailOtpMutation,
    };
};
