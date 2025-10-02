import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { SignUpSchema, type SignUpFormData } from '../types/signup';
import { signupService, type RegistrationErrorData } from '../services/signup.service';
import { ApiError } from '../../../../types/errors';
import { formatMobileWithCountryCode } from '../../../../utils/phoneUtils';

type SignupStage =
  | 'registration'
  | 'mobile_verification'
  | 'email_verification'
  | 'edit_email'
  | 'edit_mobile';

export function useSignup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<SignUpFormData>({
    firstName: '',
    lastName: '',
    mobileNumber: '',
    emailId: '',
    agreeToTerms: false,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof SignUpFormData, string>>>({});
  const [apiErrors, setApiErrors] = useState<{
    registration?: string;
    mobileRegistration?: string;
    emailRegistration?: string;
    mobileOtp?: string;
    emailOtp?: string;
    mobileVerification?: string;
    emailVerification?: string;
    editPhone?: string;
    editEmail?: string;
  }>({});
  const [userId, setUserId] = useState<string>('');
  const [mobileOtp, setMobileOtp] = useState('');
  const [emailOtp, setEmailOtp] = useState('');
  const [mobileVerified, setMobileVerified] = useState(false);
  const [emailVerified, setEmailVerified] = useState(false);
  const [currentStage, setCurrentStage] = useState<SignupStage>('registration');
  const [showVerification, setShowVerification] = useState(false);

  // For edit scenarios
  const [showEditOptions, setShowEditOptions] = useState(false);
  const [conflictData, setConflictData] = useState<RegistrationErrorData | null>(null);
  const [editableEmail, setEditableEmail] = useState('');
  const [editableMobile, setEditableMobile] = useState('');

  // For rate limiting
  const [mobileOtpCooldown, setMobileOtpCooldown] = useState(0);
  const [emailOtpCooldown, setEmailOtpCooldown] = useState(0);

  // For modal management
  const [showEditPhoneModal, setShowEditPhoneModal] = useState(false);
  const [showEditEmailModal, setShowEditEmailModal] = useState(false);
  const [showExistingUserModal, setShowExistingUserModal] = useState(false);
  const [existingUserData, setExistingUserData] = useState<{
    firstName: string;
    lastName: string;
    email: string;
    mobile: string;
  } | null>(null);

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

  // Handle cooldown timers
  const startCooldown = (type: 'mobile' | 'email', seconds: number) => {
    if (type === 'mobile') {
      setMobileOtpCooldown(seconds);
      const timer = setInterval(() => {
        setMobileOtpCooldown(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      setEmailOtpCooldown(seconds);
      const timer = setInterval(() => {
        setEmailOtpCooldown(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
  };

  // Initial signup mutation with enhanced error handling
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
    onSuccess: response => {
      if (response.success && response.data) {
        // Clear ALL previous API errors
        setApiErrors(prev => ({
          ...prev,
          registration: undefined,
          emailRegistration: undefined,
          mobileRegistration: undefined,
        }));

        // Set user ID
        setUserId(response.data.userId);

        // Handle different nextStep scenarios
        if (response.data.nextStep === 'mobile_verification') {
          // Fresh user or user details updated - proceed with mobile verification
          setCurrentStage('mobile_verification');
          setShowVerification(true);
          // Automatically request mobile OTP after successful registration
          const mobileWithCountryCode = formatMobileWithCountryCode(formData.mobileNumber);
          requestMobileOtpMutation.mutate(mobileWithCountryCode);
        } else if (response.data.nextStep === 'email_verification') {
          // User already verified mobile but not email - go to email verification
          setMobileVerified(true);
          setCurrentStage('email_verification');
          setShowVerification(true);
          // Automatically request email OTP
          requestEmailOtpMutation.mutate(formData.emailId);
        }
      }
    },
    onError: (error: ApiError & { data?: RegistrationErrorData }) => {
      // Handle different error scenarios based on nextStep field
      if (error.data) {
        setConflictData(error.data);
        setUserId(error.data.userId);

        // Check nextStep to determine the flow
        if (error.data.nextStep === 'mobile_verification') {
          // User details updated but not verified - proceed with mobile verification
          setCurrentStage('mobile_verification');
          setShowVerification(true);
          // Clear ALL errors since this is a valid flow
          setApiErrors(prev => ({
            ...prev,
            registration: undefined,
            emailRegistration: undefined,
            mobileRegistration: undefined,
          }));
          // Automatically request mobile OTP
          const mobileWithCountryCode = formatMobileWithCountryCode(formData.mobileNumber);
          requestMobileOtpMutation.mutate(mobileWithCountryCode);
        } else if (error.data.nextStep === 'email_verification') {
          // User already verified mobile but not email - go to email verification
          setMobileVerified(true);
          setCurrentStage('email_verification');
          setShowVerification(true);
          // Clear ALL errors since this is a valid flow
          setApiErrors(prev => ({
            ...prev,
            registration: undefined,
            emailRegistration: undefined,
            mobileRegistration: undefined,
          }));
          // Automatically request email OTP
          requestEmailOtpMutation.mutate(formData.emailId);
        } else if (error.data.nextStep === 'complete') {
          // User is already fully registered - show error AND modal
          if (error.code === 'MOBILE_ALREADY_EXISTS') {
            setApiErrors(prev => ({
              ...prev,
              mobileRegistration:
                error.message || 'This mobile number is already registered with EduFund',
            }));
          } else if (error.code === 'EMAIL_ALREADY_EXISTS') {
            setApiErrors(prev => ({
              ...prev,
              emailRegistration: error.message || 'This email is already registered with EduFund',
            }));
          } else {
            setApiErrors(prev => ({
              ...prev,
              registration:
                error.message || 'This email or mobile number is already registered with EduFund',
            }));
          }

          // Show modal asking if this is the user
          setExistingUserData({
            firstName: error.data.firstName,
            lastName: error.data.lastName,
            email: error.data.email,
            mobile: error.data.mobile,
          });
          setShowExistingUserModal(true);
        } else {
          // Fallback for other scenarios
          setApiErrors(prev => ({
            ...prev,
            registration: error.message || 'Registration failed. Please try again.',
          }));
        }
      } else {
        // Handle specific error codes or generic errors when no data is provided
        if (error.code === 'MOBILE_ALREADY_EXISTS') {
          setApiErrors(prev => ({
            ...prev,
            mobileRegistration: 'This mobile number is already registered with EduFund',
          }));
        } else if (error.code === 'EMAIL_ALREADY_EXISTS') {
          setApiErrors(prev => ({
            ...prev,
            emailRegistration: 'This email is already registered with EduFund',
          }));
        } else {
          setApiErrors(prev => ({
            ...prev,
            registration: 'Registration failed. Please try again.',
          }));
        }
      }

      console.error('Registration failed:', error);
    },
  });

  // Edit phone mutation
  const editPhoneMutation = useMutation({
    mutationKey: ['auth', 'editPhone'],
    mutationFn: ({ email, newMobile }: { email: string; newMobile: string }) =>
      signupService.editPhone({ email, newMobile }),
    onSuccess: (response, variables) => {
      console.log('Edit phone response:', response);
      if (response.success && response.data) {
        console.log('response.data.mobile:', response.data.mobile);

        // Use the original newMobile from the request instead of API response
        // because API might return masked number
        const newMobileWithoutCountryCode = variables.newMobile.replace('+91', '');
        console.log('Using original newMobile without country code:', newMobileWithoutCountryCode);

        setFormData(prev => ({ ...prev, mobileNumber: newMobileWithoutCountryCode }));

        // Close edit modal and clear errors
        setShowEditPhoneModal(false);
        setApiErrors(prev => ({ ...prev, editPhone: undefined }));

        if (response.data.otpTriggered) {
          setCurrentStage('mobile_verification');
          setShowVerification(true);
          // Reset verification status since we're starting fresh
          setMobileVerified(false);
          // Clear any existing OTP
          setMobileOtp('');
        }
      }
    },
    onError: (error: ApiError) => {
      if (error.code === 'MOBILE_ALREADY_VERIFIED') {
        setApiErrors(prev => ({
          ...prev,
          editPhone: 'Mobile number cannot be changed after verification',
        }));
      } else {
        setApiErrors(prev => ({
          ...prev,
          editPhone: 'Failed to update mobile number. Please try again.',
        }));
      }
    },
  });

  // Edit email mutation
  const editEmailMutation = useMutation({
    mutationKey: ['auth', 'editEmail'],
    mutationFn: ({ currentEmail, newEmail }: { currentEmail: string; newEmail: string }) =>
      signupService.editEmail({ currentEmail, newEmail }),
    onSuccess: response => {
      if (response.success && response.data) {
        // Update form data with new email
        setFormData(prev => ({ ...prev, emailId: response.data!.email || prev.emailId }));

        // Close edit modal
        setShowEditEmailModal(false);

        if (response.data.otpTriggered) {
          // Clear edit email errors
          setApiErrors(prev => ({ ...prev, editEmail: undefined }));
          // If mobile is not verified yet, stay in mobile verification mode
          // If mobile is verified, move to email verification
          if (!mobileVerified) {
            setCurrentStage('mobile_verification');
          } else {
            setCurrentStage('email_verification');
          }
          setShowVerification(true);
          setShowEditOptions(false);
          // Reset verification status since we're starting fresh
          setEmailVerified(false);
          // Clear any existing OTP
          setEmailOtp('');
        }
      }
    },
    onError: () => {
      setApiErrors(prev => ({ ...prev, editEmail: 'Failed to update email. Please try again.' }));
    },
  });

  // Request mobile OTP mutation with rate limiting
  const requestMobileOtpMutation = useMutation({
    mutationKey: ['auth', 'requestMobileOtp'],
    mutationFn: (mobile: string) => signupService.requestMobileOtp(mobile),
    onSuccess: response => {
      if (response.success) {
        // Clear any previous mobile OTP errors
        setApiErrors(prev => ({ ...prev, mobileOtp: undefined }));
      }
    },
    onError: (error: ApiError) => {
      if (error.code === 'ALREADY_VERIFIED') {
        setMobileVerified(true);
        setCurrentStage('email_verification');
        requestEmailOtpMutation.mutate(formData.emailId);
      } else if (error.code === 'RATE_LIMITED' && error.retryAfter) {
        startCooldown('mobile', error.retryAfter);
        setApiErrors(prev => ({
          ...prev,
          mobileOtp: `Please wait ${error.retryAfter} seconds before requesting again`,
        }));
      } else {
        setApiErrors(prev => ({
          ...prev,
          mobileOtp: 'Unable to send OTP. Please try again later.',
        }));
      }
    },
  });

  // Verify mobile OTP mutation
  const verifyMobileOtpMutation = useMutation({
    mutationKey: ['auth', 'verifyMobileOtp'],
    mutationFn: ({ mobile, otp }: { mobile: string; otp: string }) => {
      console.log('=== MUTATION CALLED ===');
      console.log('verifyMobileOtp mutation called with:', { mobile, otp });
      return signupService.verifyMobileOtp(mobile, otp);
    },
    onSuccess: response => {
      console.log('Mobile verification SUCCESS:', response);
      if (response.success && response.data) {
        setMobileVerified(true);
        setCurrentStage('email_verification');
        // Clear mobile verification errors
        setApiErrors(prev => ({ ...prev, mobileVerification: undefined }));
        // Automatically request email OTP after successful mobile verification
        requestEmailOtpMutation.mutate(formData.emailId);
      }
    },
    onError: () => {
      setApiErrors(prev => {
        const newErrors = {
          ...prev,
          mobileVerification:
            'Mobile verification unsuccessful. Please check your OTP and try again.',
        };
        return newErrors;
      });
    },
  });

  // Request email OTP mutation with rate limiting
  const requestEmailOtpMutation = useMutation({
    mutationKey: ['auth', 'requestEmailOtp'],
    mutationFn: (email: string) => signupService.requestEmailOtp(email),
    onSuccess: response => {
      if (response.success) {
        // Clear any previous email OTP errors
        setApiErrors(prev => ({ ...prev, emailOtp: undefined }));
      }
    },
    onError: (error: ApiError) => {
      if (error.code === 'MOBILE_NOT_VERIFIED') {
        setCurrentStage('mobile_verification');
        setApiErrors(prev => ({ ...prev, emailOtp: 'Please verify your mobile number first' }));
      } else if (error.code === 'RATE_LIMITED' && error.retryAfter) {
        startCooldown('email', error.retryAfter);
        setApiErrors(prev => ({
          ...prev,
          emailOtp: `Please wait ${error.retryAfter} seconds before requesting again`,
        }));
      } else {
        setApiErrors(prev => ({
          ...prev,
          emailOtp: 'Unable to send OTP. Please try again later.',
        }));
      }
    },
  });

  // Verify email OTP mutation
  const verifyEmailOtpMutation = useMutation({
    mutationKey: ['auth', 'verifyEmailOtp'],
    mutationFn: ({ email, otp }: { email: string; otp: string }) =>
      signupService.verifyEmailOtp(email, otp),
    onSuccess: response => {
      console.log('Email verification response:', response);
      // If onSuccess is called, assume verification worked unless response explicitly indicates failure
      if (response && response.success === false) {
        console.log('Email verification response indicates failure:', response);
        setApiErrors(prev => ({
          ...prev,
          emailVerification:
            'Email verification unsuccessful. Please check your OTP and try again.',
        }));
      } else {
        console.log('Email verification successful (assuming success since onSuccess was called)');
        setEmailVerified(true);
        // Clear email verification errors
        setApiErrors(prev => ({ ...prev, emailVerification: undefined }));
        // Navigate to login after successful registration
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      }
    },
    onError: error => {
      console.log('Email verification error:', error);
      setApiErrors(prev => {
        const newErrors = {
          ...prev,
          emailVerification:
            'Email verification unsuccessful. Please check your OTP and try again.',
        };
        return newErrors;
      });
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
    if (mobileOtp.length !== 6) {
      return;
    }

    // Check if mobile number is masked and handle it
    const actualMobileNumber = formData.mobileNumber;
    if (formData.mobileNumber.includes('*')) {
      setApiErrors(prev => ({
        ...prev,
        mobileVerification: 'Invalid mobile number. Please edit your mobile number again.',
      }));
      return;
    }

    const mobileWithCountryCode = formatMobileWithCountryCode(actualMobileNumber);
    verifyMobileOtpMutation.mutate({ mobile: mobileWithCountryCode, otp: mobileOtp });
  };

  const handleRequestEmailOtp = () => {
    requestEmailOtpMutation.mutate(formData.emailId);
  };

  const handleVerifyEmail = () => {
    if (emailOtp.length !== 6) return;
    verifyEmailOtpMutation.mutate({ email: formData.emailId, otp: emailOtp });
  };

  // Edit handlers
  const handleEditEmail = (newEmail: string) => {
    editEmailMutation.mutate({ currentEmail: formData.emailId, newEmail });
  };

  const handleEditPhone = (newMobile: string) => {
    editPhoneMutation.mutate({
      email: formData.emailId,
      newMobile: formatMobileWithCountryCode(newMobile),
    });
  };

  const handleContinueWithExisting = () => {
    // If user wants to continue with existing account, navigate to login
    setTimeout(() => {
      navigate('/login');
    }, 1500);
  };

  // Modal management functions
  const openEditPhoneModal = () => setShowEditPhoneModal(true);
  const closeEditPhoneModal = () => setShowEditPhoneModal(false);
  const openEditEmailModal = () => setShowEditEmailModal(true);
  const closeEditEmailModal = () => setShowEditEmailModal(false);
  const closeExistingUserModal = () => {
    setShowExistingUserModal(false);
    setExistingUserData(null);
  };
  const handleConfirmLogin = () => {
    closeExistingUserModal();
    navigate('/login');
  };

  const clearApiError = (field: keyof typeof apiErrors) => {
    setApiErrors(prev => ({ ...prev, [field]: undefined }));
  };

  return {
    formData,
    setFormData,
    errors,
    apiErrors,
    clearApiError,
    validateField,
    validateAll,
    userId,
    mobileOtp,
    setMobileOtp,
    emailOtp,
    setEmailOtp,
    mobileVerified,
    emailVerified,
    showVerification,
    currentStage,
    showEditOptions,
    conflictData,
    editableEmail,
    setEditableEmail,
    editableMobile,
    setEditableMobile,
    mobileOtpCooldown,
    emailOtpCooldown,
    showEditPhoneModal,
    showEditEmailModal,
    showExistingUserModal,
    existingUserData,
    openEditPhoneModal,
    closeEditPhoneModal,
    openEditEmailModal,
    closeEditEmailModal,
    closeExistingUserModal,
    handleConfirmLogin,
    handleSignup,
    handleRequestMobileOtp,
    handleVerifyMobile,
    handleRequestEmailOtp,
    handleVerifyEmail,
    handleEditEmail,
    handleEditPhone,
    handleContinueWithExisting,
    signupMutation,
    requestMobileOtpMutation,
    verifyMobileOtpMutation,
    requestEmailOtpMutation,
    verifyEmailOtpMutation,
    editPhoneMutation,
    editEmailMutation,
  };
}
