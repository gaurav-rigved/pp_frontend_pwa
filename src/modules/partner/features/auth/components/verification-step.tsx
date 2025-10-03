import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CheckCircle2, Loader2, Phone, Mail, X } from 'lucide-react';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp';

interface VerificationStepProps {
  userEmail: string;
  userMobile: string;
  mobileOtp: string;
  setMobileOtp: (otp: string) => void;
  emailOtp: string;
  setEmailOtp: (otp: string) => void;
  mobileVerified: boolean;
  emailVerified: boolean;
  isVerifying: boolean;
  isMobileVerifying: boolean;
  onRequestMobileOtp: () => void;
  onVerifyMobile: () => void;
  onRequestEmailOtp: () => void;
  onVerifyEmail: () => void;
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
  isVerifying,
  isMobileVerifying,
  onRequestMobileOtp,
  onVerifyMobile,
  onRequestEmailOtp,
  onVerifyEmail,
  requestMobileOtpMutation,
  verifyMobileOtpMutation,
  requestEmailOtpMutation,
  verifyEmailOtpMutation,
}: VerificationStepProps) {
  const [mobileVerificationFailed, setMobileVerificationFailed] = useState(false);
  const [emailVerificationFailed, setEmailVerificationFailed] = useState(false);

  // Reset failure states when OTP changes
  useEffect(() => {
    if (mobileOtp.length > 0) {
      setMobileVerificationFailed(false);
    }
  }, [mobileOtp]);

  useEffect(() => {
    if (emailOtp.length > 0) {
      setEmailVerificationFailed(false);
    }
  }, [emailOtp]);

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
    if (mobileOtp.length !== 6) return;
    setMobileVerificationFailed(false); // Reset failure state before verification
    onVerifyMobile();
  };

  const handleVerifyEmail = async () => {
    if (emailOtp.length !== 6) return;
    setEmailVerificationFailed(false); // Reset failure state before verification
    onVerifyEmail();
  };

  // Format mobile for display (mask middle digits)
  const maskedMobile = userMobile.replace(/(\+91\d{3})\d{4}(\d{3})/, '$1****$2');
  // Format email for display (mask username)
  const maskedEmail = userEmail.replace(/(.{2}).*(@.*)/, '$1***$2');

  return (
    <div className='w-full mx-auto px-3 sm:px-4'>
      {/* Logo */}
      <div className='text-center mb-4 sm:mb-6'>
        <h1 className='text-xl sm:text-2xl font-bold text-[color:var(--ef-primary)]'>edufund</h1>
      </div>

      <Card className='w-full max-w-[480px] sm:max-w-[520px] mx-auto bg-white shadow-sm border border-gray-200 rounded-2xl'>
        <CardHeader className='p-4 sm:p-5 pb-2 text-left'>
          <CardTitle className='text-xl sm:text-base font-bold text-gray-900'>
            Just few steps left to onboard
          </CardTitle>
          <CardDescription className='text-xs text-gray-600'>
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
                        Please enter OTP sent to{' '}
                        <span className='text-blue-600 font-medium'>{maskedMobile}</span>
                      </p>
                    </div>
                  </div>
                  {mobileVerified ? (
                    <CheckCircle2 className='w-5 h-5 text-green-600 shrink-0' />
                  ) : mobileVerificationFailed ? (
                    <X className='w-5 h-5 text-red-600 shrink-0' />
                  ) : isMobileVerifying ? (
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
                        onChange={val => setMobileOtp(val.replace(/\D/g, '').slice(0, 6))}
                        disabled={isMobileVerifying || requestMobileOtpMutation.isPending}
                      >
                        <InputOTPGroup className='gap-1 sm:gap-2 max-[360px]:gap-0.5'>
                          <InputOTPSlot
                            index={0}
                            className='h-9 w-9 sm:h-12 sm:w-12 max-[360px]:h-8 max-[360px]:w-8 text-sm sm:text-base border-2 border-blue-200 rounded-lg focus:border-blue-500'
                          />
                          <InputOTPSlot
                            index={1}
                            className='h-9 w-9 sm:h-12 sm:w-12 max-[360px]:h-8 max-[360px]:w-8 text-sm sm:text-base border-2 border-blue-200 rounded-lg focus:border-blue-500'
                          />
                          <InputOTPSlot
                            index={2}
                            className='h-9 w-9 sm:h-12 sm:w-12 max-[360px]:h-8 max-[360px]:w-8 text-sm sm:text-base border-2 border-blue-200 rounded-lg focus:border-blue-500'
                          />
                          <InputOTPSlot
                            index={3}
                            className='h-9 w-9 sm:h-12 sm:w-12 max-[360px]:h-8 max-[360px]:w-8 text-sm sm:text-base border-2 border-blue-200 rounded-lg focus:border-blue-500'
                          />
                          <InputOTPSlot
                            index={4}
                            className='h-9 w-9 sm:h-12 sm:w-12 max-[360px]:h-8 max-[360px]:w-8 text-sm sm:text-base border-2 border-blue-200 rounded-lg focus:border-blue-500'
                          />
                          <InputOTPSlot
                            index={5}
                            className='h-9 w-9 sm:h-12 sm:w-12 max-[360px]:h-8 max-[360px]:w-8 text-sm sm:text-base border-2 border-blue-200 rounded-lg focus:border-blue-500'
                          />
                        </InputOTPGroup>
                      </InputOTP>
                    </div>
                    <div className='flex justify-end'>
                      <Button
                        variant='link'
                        onClick={onRequestMobileOtp}
                        disabled={requestMobileOtpMutation.isPending}
                        className='text-xs text-blue-600 p-0 h-auto'
                      >
                        {requestMobileOtpMutation.isPending ? 'Sending...' : 'Resend OTP'}
                      </Button>
                    </div>
                    <div className='flex justify-center'>
                      <Button
                        onClick={handleVerifyMobile}
                        disabled={
                          mobileOtp.length !== 6 ||
                          isMobileVerifying ||
                          requestMobileOtpMutation.isPending
                        }
                        className='w-full h-11 sm:h-12 bg-blue-100 hover:bg-blue-200 text-blue-600 text-sm font-medium border border-blue-200 disabled:bg-gray-100 disabled:text-gray-400 disabled:border-gray-200'
                        variant='outline'
                      >
                        {isMobileVerifying ? (
                          <>
                            <Loader2 className='w-4 h-4 mr-2 animate-spin' />
                            Verifying...
                          </>
                        ) : (
                          'Verify mobile number'
                        )}
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Email Verification */}
            <div className={`space-y-3 ${!mobileVerified ? 'opacity-40 pointer-events-none' : ''}`}>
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
                        <span className='text-blue-600 font-medium'>{maskedEmail}</span>
                      </p>
                    </div>
                  </div>
                  {emailVerified ? (
                    <CheckCircle2 className='w-5 h-5 text-green-600 shrink-0' />
                  ) : emailVerificationFailed ? (
                    <X className='w-5 h-5 text-red-600 shrink-0' />
                  ) : isVerifying ? (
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
                        onChange={val => setEmailOtp(val.replace(/\D/g, '').slice(0, 6))}
                        disabled={isVerifying || requestEmailOtpMutation.isPending}
                      >
                        <InputOTPGroup className='gap-1 sm:gap-2 max-[360px]:gap-0.5'>
                          <InputOTPSlot
                            index={0}
                            className='h-9 w-9 sm:h-12 sm:w-12 max-[360px]:h-8 max-[360px]:w-8 text-sm sm:text-base border-2 border-blue-200 rounded-lg focus:border-blue-500'
                          />
                          <InputOTPSlot
                            index={1}
                            className='h-9 w-9 sm:h-12 sm:w-12 max-[360px]:h-8 max-[360px]:w-8 text-sm sm:text-base border-2 border-blue-200 rounded-lg focus:border-blue-500'
                          />
                          <InputOTPSlot
                            index={2}
                            className='h-9 w-9 sm:h-12 sm:w-12 max-[360px]:h-8 max-[360px]:w-8 text-sm sm:text-base border-2 border-blue-200 rounded-lg focus:border-blue-500'
                          />
                          <InputOTPSlot
                            index={3}
                            className='h-9 w-9 sm:h-12 sm:w-12 max-[360px]:h-8 max-[360px]:w-8 text-sm sm:text-base border-2 border-blue-200 rounded-lg focus:border-blue-500'
                          />
                          <InputOTPSlot
                            index={4}
                            className='h-9 w-9 sm:h-12 sm:w-12 max-[360px]:h-8 max-[360px]:w-8 text-sm sm:text-base border-2 border-blue-200 rounded-lg focus:border-blue-500'
                          />
                          <InputOTPSlot
                            index={5}
                            className='h-9 w-9 sm:h-12 sm:w-12 max-[360px]:h-8 max-[360px]:w-8 text-sm sm:text-base border-2 border-blue-200 rounded-lg focus:border-blue-500'
                          />
                        </InputOTPGroup>
                      </InputOTP>
                    </div>
                    <div className='flex justify-end'>
                      <Button
                        variant='link'
                        onClick={onRequestEmailOtp}
                        disabled={requestEmailOtpMutation.isPending}
                        className='text-xs text-blue-600 p-0 h-auto'
                      >
                        {requestEmailOtpMutation.isPending ? 'Sending...' : 'Resend OTP'}
                      </Button>
                    </div>
                    <div className='flex justify-center'>
                      <Button
                        onClick={handleVerifyEmail}
                        disabled={
                          emailOtp.length !== 6 || isVerifying || requestEmailOtpMutation.isPending
                        }
                        className='w-full h-11 sm:h-12 bg-blue-100 hover:bg-blue-200 text-blue-600 text-sm font-medium border border-blue-200 disabled:bg-gray-100 disabled:text-gray-400 disabled:border-gray-200'
                        variant='outline'
                      >
                        {isVerifying ? (
                          <>
                            <Loader2 className='w-4 h-4 mr-2 animate-spin' />
                            Verifying...
                          </>
                        ) : (
                          'Verify'
                        )}
                      </Button>
                    </div>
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
    </div>
  );
}
