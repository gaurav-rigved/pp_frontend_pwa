import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CheckCircle2, Loader2, Phone, Mail, X, Pencil } from 'lucide-react';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp';
import { EditPhoneModal } from './EditPhoneModal';
import { EditEmailModal } from './EditEmailModal';

interface VerificationStepProps {
  userEmail: string;
  userMobile: string;
  mobileOtp: string;
  setMobileOtp: (otp: string) => void;
  emailOtp: string;
  setEmailOtp: (otp: string) => void;
  mobileVerified: boolean;
  emailVerified: boolean;
  mobileOtpCooldown?: number;
  emailOtpCooldown?: number;
  onRequestMobileOtp: () => void;
  onVerifyMobile: () => void;
  onRequestEmailOtp: () => void;
  onVerifyEmail: () => void;
  onEditPhone?: (newPhone: string) => void;
  onEditEmail?: (newEmail: string) => void;
  showEditPhoneModal?: boolean;
  showEditEmailModal?: boolean;
  openEditPhoneModal?: () => void;
  closeEditPhoneModal?: () => void;
  openEditEmailModal?: () => void;
  closeEditEmailModal?: () => void;
  editPhoneMutation?: {
    isPending: boolean;
    error: unknown;
  };
  editEmailMutation?: {
    isPending: boolean;
    error: unknown;
  };
  requestMobileOtpMutation: {
    isPending: boolean;
    error: unknown;
  };
  verifyMobileOtpMutation: {
    isPending: boolean;
    error: unknown;
  };
  requestEmailOtpMutation: {
    isPending: boolean;
    error: unknown;
  };
  verifyEmailOtpMutation: {
    isPending: boolean;
    error: unknown;
  };
  apiErrors?: {
    registration?: string;
    mobileRegistration?: string;
    emailRegistration?: string;
    mobileOtp?: string;
    emailOtp?: string;
    mobileVerification?: string;
    emailVerification?: string;
    editPhone?: string;
    editEmail?: string;
  };
  clearApiError?: (field: keyof NonNullable<VerificationStepProps['apiErrors']>) => void;
}

export function VerificationStep({
  userEmail,
  userMobile,
  mobileOtp,
  setMobileOtp,
  emailOtp,
  setEmailOtp,
  mobileVerified,
  emailVerified,
  mobileOtpCooldown = 0,
  emailOtpCooldown = 0,
  onRequestMobileOtp,
  onVerifyMobile,
  onRequestEmailOtp,
  onVerifyEmail,
  onEditPhone,
  onEditEmail,
  showEditPhoneModal = false,
  showEditEmailModal = false,
  openEditPhoneModal,
  closeEditPhoneModal,
  openEditEmailModal,
  closeEditEmailModal,
  editPhoneMutation,
  editEmailMutation,
  requestMobileOtpMutation,
  verifyMobileOtpMutation,
  requestEmailOtpMutation,
  verifyEmailOtpMutation,
  apiErrors,
  clearApiError,
}: VerificationStepProps) {
  const [mobileVerificationFailed, setMobileVerificationFailed] = useState(false);
  const [emailVerificationFailed, setEmailVerificationFailed] = useState(false);

  // Debug apiErrors
  useEffect(() => {
    if (apiErrors) {
      // Console logs removed for production
    }
  }, [apiErrors]);

  // Reset failure states when OTP changes
  useEffect(() => {
    if (mobileOtp.length > 0) {
      setMobileVerificationFailed(false);
      // Only clear mobile verification errors when user starts typing, not on every change
      if (mobileOtp.length === 1) {
        clearApiError?.('mobileVerification');
      }
    }
  }, [mobileOtp, clearApiError]);

  useEffect(() => {
    if (emailOtp.length > 0) {
      setEmailVerificationFailed(false);
      // Only clear email verification errors when user starts typing, not on every change
      if (emailOtp.length === 1) {
        clearApiError?.('emailVerification');
      }
    }
  }, [emailOtp, clearApiError]);

  // Track verification failures
  useEffect(() => {
    if (verifyMobileOtpMutation.error) {
      setMobileVerificationFailed(true);
    }
  }, [verifyMobileOtpMutation.error]);

  useEffect(() => {
    if (verifyEmailOtpMutation.error) {
      setEmailVerificationFailed(true);
    }
  }, [verifyEmailOtpMutation.error]);

  const handleVerifyMobile = async () => {
    if (mobileOtp.length !== 6) {
      return;
    }

    setMobileVerificationFailed(false); // Reset failure state before verification
    onVerifyMobile();
  };

  const handleVerifyEmail = async () => {
    if (emailOtp.length !== 6) return;
    setEmailVerificationFailed(false); // Reset failure state before verification
    onVerifyEmail();
  };

  // Format mobile for display (no masking)
  // const maskedMobile = userMobile.replace(/(\+91\d{3})\d{4}(\d{3})/, '$1****$2');
  // Format email for display (no masking)
  // const maskedEmail = userEmail.replace(/(.{2}).*(@.*)/, '$1***$2');

  return (
    <>
      {/* Desktop Background */}
      <div
        className='hidden sm:flex fixed inset-0 w-screen h-screen items-center justify-center overflow-auto'
        style={{
          backgroundImage: "url('/src/assets/Investment page BG.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className='w-full max-w-[520px] mx-auto px-3 sm:px-4 py-8'>
          {/* Logo */}
          <div className='text-center mb-6'>
            <h1 className='text-3xl font-bold text-[#202124]'>edufund</h1>
          </div>

          <Card className='bg-white/95 backdrop-blur-sm shadow-xl border-0 rounded-2xl'>
            <CardHeader className='p-4 sm:p-5 pb-2 text-left'>
              <CardTitle className='text-xl font-semibold text-gray-900'>
                Just few steps left to onboard
              </CardTitle>
              <CardDescription className='text-gray-600'>
                Complete your verification.
              </CardDescription>
            </CardHeader>

            <CardContent className='p-4 sm:p-5 pt-2'>
              <div className='space-y-3'>
                {/* Mobile Verification */}
                <div className='space-y-3'>
                  <div className='p-3 sm:p-4 rounded-lg border border-gray-200 bg-white'>
                    <div className='flex items-center justify-between mb-4'>
                      <div className='flex items-center gap-3 flex-1 min-w-0'>
                        <div className='flex items-center justify-center w-8 h-8 rounded-full bg-pink-100 shrink-0'>
                          <Phone className='w-4 h-4 text-pink-600' />
                        </div>
                        <div className='flex-1 min-w-0'>
                          <p className='text-sm font-medium text-gray-900 mb-1'>
                            Complete mobile verification
                          </p>
                          <p className='text-xs text-gray-500'>
                            {mobileVerified ? (
                              <span className=' font-medium'>
                                Mobile number successfully verified
                              </span>
                            ) : (
                              <>
                                Please enter OTP sent to{' '}
                                <span className='text-blue-600 font-medium inline-flex items-center gap-1'>
                                  {userMobile}
                                  <button
                                    onClick={() => openEditPhoneModal?.()}
                                    className='inline-flex items-center justify-center w-3 h-3 text-blue-600 hover:text-blue-700 transition-colors cursor-pointer'
                                    title='Edit phone number'
                                  >
                                    <Pencil className='w-3 h-3 fill-current' />
                                  </button>
                                </span>
                              </>
                            )}
                          </p>
                        </div>
                      </div>
                      {mobileVerified ? (
                        <CheckCircle2 className='w-5 h-5 text-green-600 shrink-0' />
                      ) : mobileVerificationFailed ? (
                        <X className='w-5 h-5 text-red-600 shrink-0' />
                      ) : verifyMobileOtpMutation.isPending ? (
                        <Loader2 className='w-5 h-5 text-pink-500 shrink-0 animate-spin' />
                      ) : (
                        <div className='w-5 h-5 shrink-0 flex items-center justify-center'>
                          <div className='w-5 h-5 rounded-full border-2 border-gray-300 flex items-center justify-center text-gray-400 text-xs font-bold'>
                            1
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Mobile OTP Input - Inside the card */}
                    {!mobileVerified && (
                      <div className='space-y-4'>
                        {requestMobileOtpMutation.isPending && (
                          <div className='text-center py-2'>
                            <p className='text-xs text-blue-600'>Sending OTP...</p>
                          </div>
                        )}
                        <div className='flex justify-center'>
                          <InputOTP
                            maxLength={6}
                            value={mobileOtp}
                            onChange={val => {
                              setMobileOtp(val.replace(/\D/g, '').slice(0, 6));
                              // Clear failure state when user starts typing
                              if (mobileVerificationFailed && val.length > 0) {
                                setMobileVerificationFailed(false);
                              }
                            }}
                            disabled={
                              verifyMobileOtpMutation.isPending ||
                              requestMobileOtpMutation.isPending
                            }
                          >
                            <InputOTPGroup className='gap-1 sm:gap-2 max-[360px]:gap-0.5'>
                              <InputOTPSlot
                                index={0}
                                className={`h-9 w-9 sm:h-12 sm:w-12 max-[360px]:h-8 max-[360px]:w-8 text-sm sm:text-base border-2 rounded-lg focus:border-blue-500 ${
                                  mobileVerificationFailed || apiErrors?.mobileOtp
                                    ? '!border-red-300 !border-2'
                                    : 'border-blue-200'
                                }`}
                              />
                              <InputOTPSlot
                                index={1}
                                className={`h-9 w-9 sm:h-12 sm:w-12 max-[360px]:h-8 max-[360px]:w-8 text-sm sm:text-base border-2 rounded-lg focus:border-blue-500 ${
                                  mobileVerificationFailed || apiErrors?.mobileOtp
                                    ? '!border-red-300 !border-2'
                                    : 'border-blue-200'
                                }`}
                              />
                              <InputOTPSlot
                                index={2}
                                className={`h-9 w-9 sm:h-12 sm:w-12 max-[360px]:h-8 max-[360px]:w-8 text-sm sm:text-base border-2 rounded-lg focus:border-blue-500 ${
                                  mobileVerificationFailed || apiErrors?.mobileOtp
                                    ? '!border-red-300 !border-2'
                                    : 'border-blue-200'
                                }`}
                              />
                              <InputOTPSlot
                                index={3}
                                className={`h-9 w-9 sm:h-12 sm:w-12 max-[360px]:h-8 max-[360px]:w-8 text-sm sm:text-base border-2 rounded-lg focus:border-blue-500 ${
                                  mobileVerificationFailed || apiErrors?.mobileOtp
                                    ? '!border-red-300 !border-2'
                                    : 'border-blue-200'
                                }`}
                              />
                              <InputOTPSlot
                                index={4}
                                className={`h-9 w-9 sm:h-12 sm:w-12 max-[360px]:h-8 max-[360px]:w-8 text-sm sm:text-base border-2 rounded-lg focus:border-blue-500 ${
                                  mobileVerificationFailed || apiErrors?.mobileOtp
                                    ? '!border-red-300 !border-2'
                                    : 'border-blue-200'
                                }`}
                              />
                              <InputOTPSlot
                                index={5}
                                className={`h-9 w-9 sm:h-12 sm:w-12 max-[360px]:h-8 max-[360px]:w-8 text-sm sm:text-base border-2 rounded-lg focus:border-blue-500 ${
                                  mobileVerificationFailed || apiErrors?.mobileOtp
                                    ? '!border-red-300 !border-2'
                                    : 'border-blue-200'
                                }`}
                              />
                            </InputOTPGroup>
                          </InputOTP>
                        </div>
                        <div className='flex justify-end items-center'>
                          <Button
                            variant='link'
                            onClick={onRequestMobileOtp}
                            disabled={requestMobileOtpMutation.isPending || mobileOtpCooldown > 0}
                            className='text-xs text-blue-600 p-0 h-auto'
                          >
                            {requestMobileOtpMutation.isPending
                              ? 'Sending...'
                              : mobileOtpCooldown > 0
                                ? `Resend OTP (${mobileOtpCooldown}s)`
                                : 'Resend OTP'}
                          </Button>
                        </div>
                        <div className='flex justify-center'>
                          <Button
                            onClick={handleVerifyMobile}
                            disabled={
                              mobileOtp.length !== 6 ||
                              verifyMobileOtpMutation.isPending ||
                              requestMobileOtpMutation.isPending
                            }
                            className='w-full h-11 sm:h-12 bg-blue-100 hover:bg-blue-200 text-blue-600 text-sm font-medium border border-blue-200 disabled:bg-gray-100 disabled:text-gray-400 disabled:border-gray-200'
                            variant='outline'
                          >
                            {verifyMobileOtpMutation.isPending ? (
                              <>
                                <Loader2 className='w-4 h-4 mr-2 animate-spin' />
                                Verifying...
                              </>
                            ) : (
                              'Verify mobile number'
                            )}
                          </Button>
                        </div>
                        {/* Mobile Verification API Errors */}
                        {apiErrors?.mobileOtp && (
                          <p className='text-xs text-red-600 text-center'>{apiErrors.mobileOtp}</p>
                        )}
                        {apiErrors?.mobileVerification && (
                          <p className='text-xs text-red-600 text-center'>
                            {apiErrors.mobileVerification}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Email Verification */}
                <div
                  className={`space-y-3 ${!mobileVerified ? 'opacity-40 pointer-events-none' : ''}`}
                >
                  <div className='p-3 sm:p-4 rounded-lg border border-gray-200 bg-white'>
                    <div className='flex items-center justify-between mb-4'>
                      <div className='flex items-center gap-3 flex-1 min-w-0'>
                        <div className='flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 shrink-0'>
                          <Mail className='w-4 h-4 text-pink-500' />
                        </div>
                        <div className='flex-1 min-w-0'>
                          <p className='text-sm font-medium text-gray-900 mb-1'>
                            Complete email ID verification
                          </p>
                          <p className='text-xs text-gray-500'>
                            Please enter OTP sent to{' '}
                            <span className='text-blue-600 font-medium inline-flex items-center gap-1'>
                              {userEmail}
                              <button
                                onClick={() => openEditEmailModal?.()}
                                className='inline-flex items-center justify-center w-3 h-3 text-blue-600 hover:text-blue-700 transition-colors cursor-pointer'
                                title='Edit email'
                              >
                                <Pencil className='w-3 h-3 fill-current' />
                              </button>
                            </span>
                          </p>
                        </div>
                      </div>
                      {emailVerified ? (
                        <CheckCircle2 className='w-5 h-5 text-green-600 shrink-0' />
                      ) : emailVerificationFailed ? (
                        <X className='w-5 h-5 text-red-600 shrink-0' />
                      ) : verifyEmailOtpMutation.isPending ? (
                        <Loader2 className='w-5 h-5 text-blue-500 shrink-0 animate-spin' />
                      ) : mobileVerified ? (
                        <div className='w-5 h-5 shrink-0 flex items-center justify-center'>
                          <div className='w-5 h-5 rounded-full border-2 border-gray-300 flex items-center justify-center text-gray-400 text-xs font-bold'>
                            2
                          </div>
                        </div>
                      ) : (
                        <div className='w-5 h-5 shrink-0 flex items-center justify-center'>
                          <div className='w-5 h-5 rounded-full border-2 border-gray-300 flex items-center justify-center text-gray-300 text-xs font-bold'>
                            2
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Email OTP Input - Inside the card when mobile is verified */}
                    {mobileVerified && !emailVerified && (
                      <div className='space-y-4'>
                        {requestEmailOtpMutation.isPending && (
                          <div className='text-center py-2'>
                            <p className='text-xs text-blue-600'>Sending OTP...</p>
                          </div>
                        )}
                        <div className='flex justify-center'>
                          <InputOTP
                            maxLength={6}
                            value={emailOtp}
                            onChange={val => {
                              setEmailOtp(val.replace(/\D/g, '').slice(0, 6));
                              // Clear failure state when user starts typing
                              if (emailVerificationFailed && val.length > 0) {
                                setEmailVerificationFailed(false);
                              }
                            }}
                            disabled={
                              verifyEmailOtpMutation.isPending || requestEmailOtpMutation.isPending
                            }
                          >
                            <InputOTPGroup className='gap-1 sm:gap-2 max-[360px]:gap-0.5'>
                              <InputOTPSlot
                                index={0}
                                className={`h-9 w-9 sm:h-12 sm:w-12 max-[360px]:h-8 max-[360px]:w-8 text-sm sm:text-base border-2 rounded-lg focus:border-blue-500 ${
                                  emailVerificationFailed || apiErrors?.emailOtp
                                    ? '!border-red-300 !border-2'
                                    : 'border-blue-200'
                                }`}
                              />
                              <InputOTPSlot
                                index={1}
                                className={`h-9 w-9 sm:h-12 sm:w-12 max-[360px]:h-8 max-[360px]:w-8 text-sm sm:text-base border-2 rounded-lg focus:border-blue-500 ${
                                  emailVerificationFailed || apiErrors?.emailOtp
                                    ? '!border-red-300 !border-2'
                                    : 'border-blue-200'
                                }`}
                              />
                              <InputOTPSlot
                                index={2}
                                className={`h-9 w-9 sm:h-12 sm:w-12 max-[360px]:h-8 max-[360px]:w-8 text-sm sm:text-base border-2 rounded-lg focus:border-blue-500 ${
                                  emailVerificationFailed || apiErrors?.emailOtp
                                    ? '!border-red-300 !border-2'
                                    : 'border-blue-200'
                                }`}
                              />
                              <InputOTPSlot
                                index={3}
                                className={`h-9 w-9 sm:h-12 sm:w-12 max-[360px]:h-8 max-[360px]:w-8 text-sm sm:text-base border-2 rounded-lg focus:border-blue-500 ${
                                  emailVerificationFailed || apiErrors?.emailOtp
                                    ? '!border-red-300 !border-2'
                                    : 'border-blue-200'
                                }`}
                              />
                              <InputOTPSlot
                                index={4}
                                className={`h-9 w-9 sm:h-12 sm:w-12 max-[360px]:h-8 max-[360px]:w-8 text-sm sm:text-base border-2 rounded-lg focus:border-blue-500 ${
                                  emailVerificationFailed || apiErrors?.emailOtp
                                    ? '!border-red-300 !border-2'
                                    : 'border-blue-200'
                                }`}
                              />
                              <InputOTPSlot
                                index={5}
                                className={`h-9 w-9 sm:h-12 sm:w-12 max-[360px]:h-8 max-[360px]:w-8 text-sm sm:text-base border-2 rounded-lg focus:border-blue-500 ${
                                  emailVerificationFailed || apiErrors?.emailOtp
                                    ? '!border-red-300 !border-2'
                                    : 'border-blue-200'
                                }`}
                              />
                            </InputOTPGroup>
                          </InputOTP>
                        </div>
                        <div className='flex justify-end items-center'>
                          <Button
                            variant='link'
                            onClick={onRequestEmailOtp}
                            disabled={requestEmailOtpMutation.isPending || emailOtpCooldown > 0}
                            className='text-xs text-blue-600 p-0 h-auto'
                          >
                            {requestEmailOtpMutation.isPending
                              ? 'Sending...'
                              : emailOtpCooldown > 0
                                ? `Resend OTP (${emailOtpCooldown}s)`
                                : 'Resend OTP'}
                          </Button>
                        </div>
                        <div className='flex justify-center'>
                          <Button
                            onClick={handleVerifyEmail}
                            disabled={
                              emailOtp.length !== 6 ||
                              verifyEmailOtpMutation.isPending ||
                              requestEmailOtpMutation.isPending
                            }
                            className='w-full h-11 sm:h-12 bg-blue-100 hover:bg-blue-200 text-blue-600 text-sm font-medium border border-blue-200 disabled:bg-gray-100 disabled:text-gray-400 disabled:border-gray-200'
                            variant='outline'
                          >
                            {verifyEmailOtpMutation.isPending ? (
                              <>
                                <Loader2 className='w-4 h-4 mr-2 animate-spin' />
                                Verifying...
                              </>
                            ) : (
                              'Verify'
                            )}
                          </Button>
                        </div>
                        {/* Email Verification API Errors */}
                        {apiErrors?.emailOtp && (
                          <p className='text-xs text-red-600 text-center'>{apiErrors.emailOtp}</p>
                        )}
                        {apiErrors?.emailVerification && (
                          <p className='text-xs text-red-600 text-center'>
                            {apiErrors.emailVerification}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Success Message */}
              {emailVerified && (
                <div className='mt-4 text-center py-2'>
                  <p className='text-sm text-green-600 font-medium mb-2'>
                    ✓ Verification completed successfully!
                  </p>
                  <p className='text-xs text-gray-500'>Redirecting to login...</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Edit Phone Modal */}
          <EditPhoneModal
            isOpen={showEditPhoneModal}
            onClose={() => closeEditPhoneModal?.()}
            onSubmit={newPhone => {
              if (onEditPhone) {
                onEditPhone(newPhone);
                // Don't close modal immediately - let the mutation handle success/error
              }
            }}
            currentPhone={userMobile}
            isLoading={editPhoneMutation?.isPending}
          />

          {/* Edit Email Modal */}
          <EditEmailModal
            isOpen={showEditEmailModal}
            onClose={() => closeEditEmailModal?.()}
            onSubmit={newEmail => {
              if (onEditEmail) {
                onEditEmail(newEmail);
                // Don't close modal immediately - let the mutation handle success/error
              }
            }}
            currentEmail={userEmail}
            isLoading={editEmailMutation?.isPending}
          />
        </div>
      </div>

      {/* Mobile Background */}
      <div
        className='sm:hidden fixed inset-0 w-screen h-screen flex items-center justify-center overflow-auto'
        style={{
          backgroundImage: "url('/src/assets/bg of signup for mobile.png')",
          backgroundSize: '100% 40%',
          backgroundPosition: 'top center',
          backgroundRepeat: 'no-repeat',
          backgroundColor: '#EEF4FF',
        }}
      >
        <div className='w-full max-w-[520px] mx-auto px-3 py-8'>
          {/* Logo */}
          <div className='text-center mb-4'>
            <h1 className='text-2xl font-bold text-[#202124]'>edufund</h1>
          </div>

          <Card className='bg-white/95 backdrop-blur-sm shadow-xl border-0 rounded-2xl'>
            <CardHeader className='p-4 pb-2 text-left'>
              <CardTitle className='text-lg font-semibold text-gray-900'>
                Just few steps left to onboard
              </CardTitle>
              <CardDescription className='text-gray-600'>
                Complete your verification.
              </CardDescription>
            </CardHeader>

            <CardContent className='p-4 pt-2'>
              {/* Same content structure as desktop but optimized for mobile */}
              <div className='space-y-3'>
                {/* Mobile Verification */}
                <div className='space-y-3'>
                  <div className='p-3 rounded-lg border border-gray-200 bg-white'>
                    <div className='flex items-center justify-between mb-4'>
                      <div className='flex items-center gap-3 flex-1 min-w-0'>
                        <div className='flex items-center justify-center w-8 h-8 rounded-full bg-pink-100 shrink-0'>
                          <Phone className='w-4 h-4 text-pink-600' />
                        </div>
                        <div className='flex-1 min-w-0'>
                          <p className='text-sm font-medium text-gray-900 mb-1'>
                            Complete mobile verification
                          </p>
                          <p className='text-xs text-gray-500'>
                            {mobileVerified ? (
                              <span className='font-medium'>
                                Mobile number successfully verified
                              </span>
                            ) : (
                              <>
                                Please enter OTP sent to{' '}
                                <span className='text-blue-600 font-medium inline-flex items-center gap-1'>
                                  {userMobile}
                                  <button
                                    onClick={() => openEditPhoneModal?.()}
                                    className='inline-flex items-center justify-center w-3 h-3 text-blue-600 hover:text-blue-700 transition-colors cursor-pointer'
                                    title='Edit phone number'
                                  >
                                    <Pencil className='w-3 h-3' />
                                  </button>
                                </span>
                              </>
                            )}
                          </p>
                        </div>
                      </div>
                      {mobileVerified && (
                        <div className='flex items-center justify-center w-8 h-8 rounded-full bg-green-100 shrink-0'>
                          <CheckCircle2 className='w-4 h-4 text-green-600' />
                        </div>
                      )}
                    </div>

                    {!mobileVerified && (
                      <div className='space-y-3'>
                        <div className='grid grid-cols-6 gap-2'>
                          <InputOTP
                            maxLength={6}
                            value={mobileOtp}
                            onChange={value => {
                              setMobileOtp(value);
                              setMobileVerificationFailed(false);
                            }}
                          >
                            <InputOTPGroup>
                              <InputOTPSlot index={0} />
                              <InputOTPSlot index={1} />
                              <InputOTPSlot index={2} />
                              <InputOTPSlot index={3} />
                              <InputOTPSlot index={4} />
                              <InputOTPSlot index={5} />
                            </InputOTPGroup>
                          </InputOTP>
                        </div>

                        <div className='flex gap-2'>
                          <Button
                            onClick={handleVerifyMobile}
                            disabled={
                              mobileOtp.length !== 6 ||
                              verifyMobileOtpMutation?.isPending ||
                              mobileVerified
                            }
                            className='flex-1 h-8 text-xs'
                          >
                            {verifyMobileOtpMutation?.isPending ? (
                              <div className='flex items-center gap-2'>
                                <Loader2 className='w-3 h-3 animate-spin' />
                                Verifying...
                              </div>
                            ) : (
                              'Verify'
                            )}
                          </Button>
                          <Button
                            variant='outline'
                            onClick={() => onRequestMobileOtp?.()}
                            disabled={
                              mobileOtpCooldown > 0 ||
                              requestMobileOtpMutation?.isPending ||
                              mobileVerified
                            }
                            className='h-8 text-xs px-3'
                          >
                            {requestMobileOtpMutation?.isPending ? (
                              <Loader2 className='w-3 h-3 animate-spin' />
                            ) : mobileOtpCooldown > 0 ? (
                              `${mobileOtpCooldown}s`
                            ) : (
                              'Resend'
                            )}
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Email Verification */}
                <div className='space-y-3'>
                  <div className='p-3 rounded-lg border border-gray-200 bg-white'>
                    <div className='flex items-center justify-between mb-4'>
                      <div className='flex items-center gap-3 flex-1 min-w-0'>
                        <div className='flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 shrink-0'>
                          <Mail className='w-4 h-4 text-blue-600' />
                        </div>
                        <div className='flex-1 min-w-0'>
                          <p className='text-sm font-medium text-gray-900 mb-1'>
                            Complete email verification
                          </p>
                          <p className='text-xs text-gray-500'>
                            {emailVerified ? (
                              <span className='font-medium'>Email successfully verified</span>
                            ) : (
                              <>
                                Please enter OTP sent to{' '}
                                <span className='text-blue-600 font-medium inline-flex items-center gap-1'>
                                  {userEmail}
                                  <button
                                    onClick={() => openEditEmailModal?.()}
                                    className='inline-flex items-center justify-center w-3 h-3 text-blue-600 hover:text-blue-700 transition-colors cursor-pointer'
                                    title='Edit email address'
                                  >
                                    <Pencil className='w-3 h-3' />
                                  </button>
                                </span>
                              </>
                            )}
                          </p>
                        </div>
                      </div>
                      {emailVerified && (
                        <div className='flex items-center justify-center w-8 h-8 rounded-full bg-green-100 shrink-0'>
                          <CheckCircle2 className='w-4 h-4 text-green-600' />
                        </div>
                      )}
                    </div>

                    {!emailVerified && (
                      <div className='space-y-3'>
                        <div className='grid grid-cols-6 gap-2'>
                          <InputOTP
                            maxLength={6}
                            value={emailOtp}
                            onChange={value => {
                              setEmailOtp(value);
                              setEmailVerificationFailed(false);
                            }}
                          >
                            <InputOTPGroup>
                              <InputOTPSlot index={0} />
                              <InputOTPSlot index={1} />
                              <InputOTPSlot index={2} />
                              <InputOTPSlot index={3} />
                              <InputOTPSlot index={4} />
                              <InputOTPSlot index={5} />
                            </InputOTPGroup>
                          </InputOTP>
                        </div>

                        <div className='flex gap-2'>
                          <Button
                            onClick={handleVerifyEmail}
                            disabled={
                              emailOtp.length !== 6 ||
                              verifyEmailOtpMutation?.isPending ||
                              emailVerified
                            }
                            className='flex-1 h-8 text-xs'
                          >
                            {verifyEmailOtpMutation?.isPending ? (
                              <div className='flex items-center gap-2'>
                                <Loader2 className='w-3 h-3 animate-spin' />
                                Verifying...
                              </div>
                            ) : (
                              'Verify'
                            )}
                          </Button>
                          <Button
                            variant='outline'
                            onClick={() => onRequestEmailOtp?.()}
                            disabled={
                              emailOtpCooldown > 0 ||
                              requestEmailOtpMutation?.isPending ||
                              emailVerified
                            }
                            className='h-8 text-xs px-3'
                          >
                            {requestEmailOtpMutation?.isPending ? (
                              <Loader2 className='w-3 h-3 animate-spin' />
                            ) : emailOtpCooldown > 0 ? (
                              `${emailOtpCooldown}s`
                            ) : (
                              'Resend'
                            )}
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Continue Button */}
                <div className='pt-2'>
                  <Button
                    onClick={() => {
                      if (mobileVerified && emailVerified) {
                        window.location.href = '/partner/dashboard';
                      }
                    }}
                    disabled={!mobileVerified || !emailVerified}
                    className='w-full h-10'
                  >
                    Continue to Dashboard
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Edit Phone Modal */}
          <EditPhoneModal
            isOpen={showEditPhoneModal || false}
            onClose={() => closeEditPhoneModal?.()}
            onSubmit={(newPhone: string) => {
              if (onEditPhone) {
                onEditPhone(newPhone);
                closeEditPhoneModal?.();
              }
            }}
            currentPhone={userMobile}
            isLoading={editPhoneMutation?.isPending}
          />

          {/* Edit Email Modal */}
          <EditEmailModal
            isOpen={showEditEmailModal || false}
            onClose={() => closeEditEmailModal?.()}
            onSubmit={(newEmail: string) => {
              if (onEditEmail) {
                onEditEmail(newEmail);
                closeEditEmailModal?.();
              }
            }}
            currentEmail={userEmail}
            isLoading={editEmailMutation?.isPending}
          />
        </div>
      </div>
    </>
  );
}
