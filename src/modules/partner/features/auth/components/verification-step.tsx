import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Loader2, Mail, X, Check, Smartphone, Edit3 } from 'lucide-react';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp';
import { UpdateDialog } from './UpdateDialog';
import LogoSvg from '@/assets/logo/logo.svg';
import InvestmentBg from '@/assets/Investment page BG.png';
import MobileSignupBg from '@/assets/bg of signup for mobile.png';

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
  const [isMobileDialogOpen, setIsMobileDialogOpen] = useState(false);
  const [isEmailDialogOpen, setIsEmailDialogOpen] = useState(false);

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

  // Format mobile for display (mask middle digits)
  const maskedMobile = userMobile.replace(/(\+91\d{3})\d{4}(\d{3})/, '$1****$2');
  // Format email for display (mask username)
  const maskedEmail = userEmail.replace(/(.{2}).*(@.*)/, '$1***$2');

  const VerificationCard = () => (
    <Card className='bg-white/95 backdrop-blur-sm shadow-xl border-0'>
      <CardHeader className='px-8 py-7.5 pb-0 text-left'>
        <CardTitle className='text-xl font-bold text-gray-900'>
          Just few steps left to onboard
        </CardTitle>
        <CardDescription className='text-xs text-gray-600'>
          Complete your verification.
        </CardDescription>
      </CardHeader>

      <CardContent className='px-8 py-7.5 pt-3'>
        <div className='space-y-3'>
          {/* Mobile Verification */}
          <div className='space-y-3'>
            <div className='p-4 rounded-lg border border-gray-200 bg-white'>
              <div className='flex items-center justify-between mb-3'>
                <div className='flex items-center gap-3 flex-1 min-w-0'>
                  <div className='flex items-center justify-center w-8 h-8 rounded-full bg-[#E91C8F] shrink-0'>
                    <Smartphone className='w-4 h-4 text-white text-bold' />
                  </div>
                  <div className='flex-1 min-w-0'>
                    <p className='text-sm font-medium text-gray-900 mb-1'>
                      Complete mobile verification
                    </p>
                    <p className='text-xs text-gray-500'>
                      {mobileVerified ? (
                        'Mobile number successfully verified'
                      ) : (
                        <>
                          Please enter OTP sent to{' '}
                          <span className='text-blue-600 font-medium'>{maskedMobile}</span>
                          <button
                            onClick={() => setIsMobileDialogOpen(true)}
                            className='ml-1 inline-flex items-center justify-center w-4 h-4 text-blue-600 hover:text-blue-700'
                          >
                            <Edit3 className='w-3 h-3' />
                          </button>
                        </>
                      )}
                    </p>
                  </div>
                </div>
                {mobileVerified ? (
                  <div className='w-5 h-5 bg-green-600 rounded-full flex items-center justify-center shrink-0'>
                    <Check className='w-3 h-3 text-white' />
                  </div>
                ) : mobileVerificationFailed ? (
                  <X className='w-5 h-5 text-red-600 shrink-0' />
                ) : isMobileVerifying ? (
                  <Loader2 className='w-5 h-5 text-pink-500 shrink-0 animate-spin' />
                ) : null}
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
                      <InputOTPGroup className='gap-1 sm:gap-6 max-[360px]:gap-0.5'>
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
                      className='w-full h-11 sm:h-12 bg-blue-700 text-white text-sm font-medium border border-gray-200 disabled:bg-blue-200 disabled:text-gray-400 disabled:border-gray-200'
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
            <div className='p-4 rounded-lg border border-gray-200 bg-white'>
              <div className='flex items-center justify-between mb-3'>
                <div className='flex items-center gap-3 flex-1 min-w-0'>
                  <div className='flex items-center justify-center w-8 h-8 rounded-full bg-[#E91C8F] shrink-0'>
                    <Mail className='w-4 h-4 text-white text-bold' />
                  </div>
                  <div className='flex-1 min-w-0'>
                    <p className='text-sm font-medium text-gray-900 mb-1'>
                      Complete email ID verification
                    </p>
                    {mobileVerified && (
                      <p className='text-xs text-gray-500'>
                        Please enter OTP sent to{' '}
                        <span className='text-blue-600 font-medium'>{maskedEmail}</span>
                        <button
                          onClick={() => setIsEmailDialogOpen(true)}
                          className='ml-1 inline-flex items-center justify-center w-4 h-4 text-blue-600 hover:text-blue-700'
                        >
                          <Edit3 className='w-3 h-3' />
                        </button>
                      </p>
                    )}
                  </div>
                </div>
                {emailVerified ? (
                  <div className='w-5 h-5 bg-green-600 rounded-full flex items-center justify-center shrink-0'>
                    <Check className='w-3 h-3 text-white' />
                  </div>
                ) : emailVerificationFailed ? (
                  <X className='w-5 h-5 text-red-600 shrink-0' />
                ) : isVerifying ? (
                  <Loader2 className='w-5 h-5 text-blue-500 shrink-0 animate-spin' />
                ) : null}
              </div>

              {/* Email OTP Input - Only show when mobile is verified */}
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
                      <InputOTPGroup className='gap-1 sm:gap-6 max-[360px]:gap-0.5'>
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
                      className='w-full h-11 sm:h-12 bg-blue-700 hover:bg-blue-700 text-white text-sm font-medium border border-gray-200 disabled:bg-blue-200 disabled:text-gray-400 disabled:border-gray-200'
                      variant='outline'
                    >
                      {isVerifying ? (
                        <>
                          <Loader2 className='w-4 h-4 mr-2 animate-spin' />
                          Verifying...
                        </>
                      ) : (
                        'Verify email ID'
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
  );

  return (
    <>
      {/* Desktop Background */}
      <div
        className='hidden sm:flex fixed inset-0 w-screen h-screen justify-center overflow-auto'
        style={{
          backgroundImage: `url(${InvestmentBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className='w-full max-w-[530px] mx-auto px-3 sm:px-4 pt-24'>
          {/* Logo */}
          <div className='text-center mb-6'>
            <img src={LogoSvg} alt='EduFund' className='h-6 mx-auto' />
          </div>

          <VerificationCard />

          {/* Update Dialogs */}
          <UpdateDialog
            isOpen={isMobileDialogOpen}
            onClose={() => setIsMobileDialogOpen(false)}
            type='mobile'
            onUpdate={(newValue: string) => {
              // Handle mobile number update logic here
              console.log('Updating mobile to:', newValue);
            }}
          />

          <UpdateDialog
            isOpen={isEmailDialogOpen}
            onClose={() => setIsEmailDialogOpen(false)}
            type='email'
            onUpdate={(newValue: string) => {
              // Handle email update logic here
              console.log('Updating email to:', newValue);
            }}
          />
        </div>
      </div>

      {/* Mobile Background */}
      <div
        className='sm:hidden fixed inset-0 w-screen h-screen flex justify-center overflow-auto'
        style={{
          backgroundImage: `url(${MobileSignupBg})`,
          backgroundSize: '100% 40%',
          backgroundPosition: 'top center',
          backgroundRepeat: 'no-repeat',
          backgroundColor: '#EEF4FF',
        }}
      >
        <div className='w-full max-w-[530px] mx-auto px-3 sm:px-4 pt-24'>
          {/* Logo */}
          <div className='text-center mb-4'>
            <img src={LogoSvg} alt='EduFund' className='h-6 mx-auto' />
          </div>

          <VerificationCard />

          {/* Update Dialogs */}
          <UpdateDialog
            isOpen={isMobileDialogOpen}
            onClose={() => setIsMobileDialogOpen(false)}
            type='mobile'
            onUpdate={(newValue: string) => {
              // Handle mobile number update logic here
              console.log('Updating mobile to:', newValue);
            }}
          />

          <UpdateDialog
            isOpen={isEmailDialogOpen}
            onClose={() => setIsEmailDialogOpen(false)}
            type='email'
            onUpdate={(newValue: string) => {
              // Handle email update logic here
              console.log('Updating email to:', newValue);
            }}
          />
        </div>
      </div>
    </>
  );
}
