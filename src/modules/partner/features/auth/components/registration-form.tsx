'use client';

import type React from 'react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { type SignUpFormData } from '../types/signup';
import { Link } from 'react-router-dom';
import { VerificationStep } from './verification-step';
import { EditOptionsStep } from './EditOptionsStep';
import { ExistingUserModal } from './ExistingUserModal';
import { useSignup } from '../hooks/useSignup';
import {
  trimAndNormalizeMobile,
  trimAndNormalizeEmail,
  trimAndNormalizeName,
} from '@/utils/inputUtils';

export function RegistrationForm() {
  const {
    formData,
    setFormData,
    errors,
    apiErrors,
    clearApiError,
    validateField,
    validateAll,
    mobileOtp,
    setMobileOtp,
    emailOtp,
    setEmailOtp,
    mobileVerified,
    emailVerified,
    showVerification,
    showEditOptions,
    conflictData,
    editableEmail,
    setEditableEmail,
    mobileOtpCooldown,
    emailOtpCooldown,
    showEditPhoneModal,
    showEditEmailModal,
    showExistingUserModal,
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
    requestMobileOtpMutation,
    verifyMobileOtpMutation,
    requestEmailOtpMutation,
    verifyEmailOtpMutation,
    editEmailMutation,
    editPhoneMutation,
  } = useSignup();

  const [summaryVisible, setSummaryVisible] = useState(false);

  const handleInputChange = (field: keyof SignUpFormData, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));

    // Clear API errors when user changes the input that was causing the error
    if (field === 'emailId') {
      clearApiError('emailRegistration');
    } else if (field === 'mobileNumber') {
      clearApiError('mobileRegistration');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateAll(formData)) {
      setSummaryVisible(true);
      return;
    }
    setSummaryVisible(false);
    handleSignup();
    // Don't set showVerification here - let the success callback handle it
  };

  // Show edit options step for conflict resolution
  if (showEditOptions && conflictData) {
    return (
      <EditOptionsStep
        conflictData={conflictData}
        currentEmail={formData.emailId}
        currentMobile={`+91${formData.mobileNumber}`}
        editableEmail={editableEmail}
        setEditableEmail={setEditableEmail}
        onEditEmail={handleEditEmail}
        onContinueWithExisting={handleContinueWithExisting}
        onBackToRegistration={() => {
          // Reset conflict state and go back to registration
          window.location.reload(); // Simple way to reset state
        }}
        editEmailMutation={editEmailMutation}
      />
    );
  }

  // Show verification step after successful registration
  if (showVerification) {
    return (
      <VerificationStep
        userEmail={formData.emailId}
        userMobile={`+91${formData.mobileNumber}`}
        mobileOtp={mobileOtp}
        setMobileOtp={setMobileOtp}
        emailOtp={emailOtp}
        setEmailOtp={setEmailOtp}
        mobileVerified={mobileVerified}
        emailVerified={emailVerified}
        mobileOtpCooldown={mobileOtpCooldown}
        emailOtpCooldown={emailOtpCooldown}
        onRequestMobileOtp={handleRequestMobileOtp}
        onVerifyMobile={handleVerifyMobile}
        onRequestEmailOtp={handleRequestEmailOtp}
        onVerifyEmail={handleVerifyEmail}
        onEditPhone={handleEditPhone}
        onEditEmail={handleEditEmail}
        showEditPhoneModal={showEditPhoneModal}
        showEditEmailModal={showEditEmailModal}
        openEditPhoneModal={openEditPhoneModal}
        closeEditPhoneModal={closeEditPhoneModal}
        openEditEmailModal={openEditEmailModal}
        closeEditEmailModal={closeEditEmailModal}
        editPhoneMutation={editPhoneMutation}
        editEmailMutation={editEmailMutation}
        requestMobileOtpMutation={requestMobileOtpMutation}
        verifyMobileOtpMutation={verifyMobileOtpMutation}
        requestEmailOtpMutation={requestEmailOtpMutation}
        verifyEmailOtpMutation={verifyEmailOtpMutation}
        apiErrors={apiErrors}
        clearApiError={clearApiError}
      />
    );
  }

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

          <Card className='bg-white/95 backdrop-blur-sm shadow-xl border-0'>
            <CardHeader className='pb-4'>
              <CardTitle className='text-2xl font-semibold'>Let's get started</CardTitle>
              <CardDescription className='text-gray-600'>
                Grow with confidence, partner with EduFund.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className='space-y-3'>
                {/* First Name */}
                <div className='space-y-2'>
                  <Label htmlFor='firstName' className='text-xs'>
                    First name <span className='text-destructive'>*</span>
                  </Label>
                  <Input
                    id='firstName'
                    type='text'
                    placeholder='Enter first name'
                    value={formData.firstName}
                    onChange={e => {
                      const trimmedValue = trimAndNormalizeName(e.target.value);
                      handleInputChange('firstName', trimmedValue);
                    }}
                    onBlur={() => validateField('firstName')}
                    onPaste={e => {
                      e.preventDefault();
                      const pastedText = e.clipboardData.getData('text');
                      const trimmedValue = trimAndNormalizeName(pastedText);
                      handleInputChange('firstName', trimmedValue);
                    }}
                    aria-invalid={!!errors.firstName}
                    aria-describedby={errors.firstName ? 'firstName-error' : undefined}
                    required
                    autoComplete='given-name'
                  />
                  {errors.firstName && (
                    <p id='firstName-error' className='text-xs text-red-600'>
                      {errors.firstName}
                    </p>
                  )}
                </div>

                {/* Last Name */}
                <div className='space-y-2'>
                  <Label htmlFor='lastName' className='text-xs'>
                    Last name <span className='text-destructive'>*</span>
                  </Label>
                  <Input
                    id='lastName'
                    type='text'
                    placeholder='Enter last name'
                    value={formData.lastName}
                    onChange={e => {
                      const trimmedValue = trimAndNormalizeName(e.target.value);
                      handleInputChange('lastName', trimmedValue);
                    }}
                    onBlur={() => validateField('lastName')}
                    onPaste={e => {
                      e.preventDefault();
                      const pastedText = e.clipboardData.getData('text');
                      const trimmedValue = trimAndNormalizeName(pastedText);
                      handleInputChange('lastName', trimmedValue);
                    }}
                    aria-invalid={!!errors.lastName}
                    aria-describedby={errors.lastName ? 'lastName-error' : undefined}
                    required
                    autoComplete='family-name'
                  />
                  {errors.lastName && (
                    <p id='lastName-error' className='text-xs text-red-600'>
                      {errors.lastName}
                    </p>
                  )}
                </div>

                {/* Mobile Number */}
                <div className='space-y-2'>
                  <Label htmlFor='mobileNumber' className='text-xs'>
                    Mobile number <span className='text-destructive'>*</span>
                  </Label>
                  <div className='flex'>
                    <span
                      className='flex select-none items-center px-2 rounded-l-md text-xs border border-input bg-input/30 text-muted-foreground'
                      aria-hidden
                    >
                      +91
                    </span>
                    <Input
                      id='mobileNumber'
                      type='tel'
                      inputMode='numeric'
                      maxLength={10}
                      pattern='[0-9]{10}'
                      placeholder='Enter mobile number'
                      value={formData.mobileNumber}
                      onChange={e => {
                        const normalizedMobile = trimAndNormalizeMobile(e.target.value);
                        handleInputChange('mobileNumber', normalizedMobile);
                      }}
                      onBlur={() => validateField('mobileNumber')}
                      onPaste={e => {
                        e.preventDefault();
                        const pastedText = e.clipboardData.getData('text');
                        const normalizedMobile = trimAndNormalizeMobile(pastedText);
                        handleInputChange('mobileNumber', normalizedMobile);
                      }}
                      aria-invalid={!!errors.mobileNumber}
                      aria-describedby={errors.mobileNumber ? 'mobileNumber-error' : 'mobileHelp'}
                      className='flex-1 rounded-l-none'
                      required
                      autoComplete='tel-national'
                    />
                  </div>
                  <p id='mobileHelp' className='text-[11px] text-muted-foreground'>
                    Enter 10-digit mobile number.
                  </p>
                  {errors.mobileNumber && (
                    <p id='mobileNumber-error' className='text-xs text-red-600'>
                      {errors.mobileNumber}
                    </p>
                  )}
                  {apiErrors.mobileRegistration && (
                    <p className='text-xs text-red-600'>{apiErrors.mobileRegistration}</p>
                  )}
                </div>

                {/* Email ID */}
                <div className='space-y-2'>
                  <Label htmlFor='emailId' className='text-xs'>
                    Email ID <span className='text-destructive'>*</span>
                  </Label>
                  <Input
                    id='emailId'
                    type='email'
                    placeholder='Enter email ID'
                    value={formData.emailId}
                    onChange={e => {
                      const normalizedEmail = trimAndNormalizeEmail(e.target.value);
                      handleInputChange('emailId', normalizedEmail);
                    }}
                    onBlur={() => validateField('emailId')}
                    onPaste={e => {
                      e.preventDefault();
                      const pastedText = e.clipboardData.getData('text');
                      const normalizedEmail = trimAndNormalizeEmail(pastedText);
                      handleInputChange('emailId', normalizedEmail);
                    }}
                    aria-invalid={!!errors.emailId}
                    aria-describedby={errors.emailId ? 'emailId-error' : undefined}
                    required
                    autoComplete='email'
                  />
                  {errors.emailId && (
                    <p id='emailId-error' className='text-xs text-red-600'>
                      {errors.emailId}
                    </p>
                  )}
                  {apiErrors.emailRegistration && (
                    <p className='text-xs text-red-600'>{apiErrors.emailRegistration}</p>
                  )}
                  {apiErrors.registration && (
                    <p className='text-xs text-red-600'>{apiErrors.registration}</p>
                  )}
                </div>

                {/* Terms and Conditions */}
                <div className='flex items-start gap-2 pt-1'>
                  <Checkbox
                    id='agreeToTerms'
                    className='border-slate-300'
                    checked={formData.agreeToTerms}
                    onCheckedChange={checked => handleInputChange('agreeToTerms', Boolean(checked))}
                    onBlur={() => validateField('agreeToTerms')}
                    required
                  />
                  <Label
                    htmlFor='agreeToTerms'
                    className='block flex-1 min-w-0 text-left text-xs leading-relaxed text-muted-foreground'
                  >
                    <span className='mr-1'>I agree to edufund</span>
                    <a href='#' className='underline text-primary whitespace-nowrap mr-1'>
                      T&C
                    </a>
                    <span className='mr-1'>and</span>
                    <a href='#' className='underline text-primary whitespace-nowrap mr-1'>
                      Privacy Policy
                    </a>
                    <span>and agree to receive messages on WhatsApp.</span>
                  </Label>
                </div>
                {errors.agreeToTerms && (
                  <p className='text-xs text-red-600'>{errors.agreeToTerms}</p>
                )}

                {/* Continue Button */}
                <Button type='submit' className='w-full mt-4' disabled={!formData.agreeToTerms}>
                  Continue
                </Button>

                {/* Zod error summary below button */}
                {summaryVisible && Object.values(errors).filter(Boolean).length > 0 && (
                  <div
                    role='alert'
                    aria-live='polite'
                    className='mt-2 rounded-md border border-red-200 bg-red-50 text-red-700 p-2.5'
                  >
                    <div className='flex items-start justify-between gap-3'>
                      <div className='space-y-1'>
                        {Array.from(new Set(Object.values(errors).filter(Boolean))).map(
                          (msg, idx) => (
                            <p key={idx} className='text-xs'>
                              {msg}
                            </p>
                          )
                        )}
                      </div>
                      <button
                        type='button'
                        onClick={() => setSummaryVisible(false)}
                        className='shrink-0 inline-flex items-center justify-center h-5 w-5 rounded-md text-red-600 hover:bg-red-100'
                        aria-label='Dismiss errors'
                      >
                        ×
                      </button>
                    </div>
                  </div>
                )}

                {/* Login Link */}
                <div className=' pt-3'>
                  <p className='text-xs text-black'>
                    Already have an account?{' '}
                    <Link
                      to='/login'
                      className='font-medium underline underline-offset-2 text-primary'
                    >
                      Login
                    </Link>
                  </p>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Existing User Modal */}
          <ExistingUserModal
            isOpen={showExistingUserModal}
            onClose={closeExistingUserModal}
            onConfirmLogin={handleConfirmLogin}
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

          <Card className='bg-white/95 backdrop-blur-sm shadow-xl border-0'>
            <CardHeader>
              <CardTitle className='text-xl'>Let's get started</CardTitle>
              <CardDescription>Grow with confidence, partner with EduFund.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className='space-y-3'>
                {/* Same form fields as desktop */}
                {/* First Name */}
                <div className='space-y-2'>
                  <Label htmlFor='firstNameMobile' className='text-xs'>
                    First name <span className='text-destructive'>*</span>
                  </Label>
                  <Input
                    id='firstNameMobile'
                    type='text'
                    placeholder='Enter first name'
                    value={formData.firstName}
                    onChange={e => {
                      const trimmedValue = trimAndNormalizeName(e.target.value);
                      handleInputChange('firstName', trimmedValue);
                    }}
                    onBlur={() => validateField('firstName')}
                    onPaste={e => {
                      e.preventDefault();
                      const pastedText = e.clipboardData.getData('text');
                      const trimmedValue = trimAndNormalizeName(pastedText);
                      handleInputChange('firstName', trimmedValue);
                    }}
                    aria-invalid={!!errors.firstName}
                    aria-describedby={errors.firstName ? 'firstName-errorMobile' : undefined}
                    required
                    autoComplete='given-name'
                  />
                  {errors.firstName && (
                    <p id='firstName-errorMobile' className='text-xs text-red-600'>
                      {errors.firstName}
                    </p>
                  )}
                </div>

                {/* Last Name */}
                <div className='space-y-2'>
                  <Label htmlFor='lastNameMobile' className='text-xs'>
                    Last name <span className='text-destructive'>*</span>
                  </Label>
                  <Input
                    id='lastNameMobile'
                    type='text'
                    placeholder='Enter last name'
                    value={formData.lastName}
                    onChange={e => {
                      const trimmedValue = trimAndNormalizeName(e.target.value);
                      handleInputChange('lastName', trimmedValue);
                    }}
                    onBlur={() => validateField('lastName')}
                    onPaste={e => {
                      e.preventDefault();
                      const pastedText = e.clipboardData.getData('text');
                      const trimmedValue = trimAndNormalizeName(pastedText);
                      handleInputChange('lastName', trimmedValue);
                    }}
                    aria-invalid={!!errors.lastName}
                    aria-describedby={errors.lastName ? 'lastName-errorMobile' : undefined}
                    required
                    autoComplete='family-name'
                  />
                  {errors.lastName && (
                    <p id='lastName-errorMobile' className='text-xs text-red-600'>
                      {errors.lastName}
                    </p>
                  )}
                </div>

                {/* Mobile Number */}
                <div className='space-y-2'>
                  <Label htmlFor='mobileNumberMobile' className='text-xs'>
                    Mobile number <span className='text-destructive'>*</span>
                  </Label>
                  <div className='flex'>
                    <span
                      className='flex select-none items-center px-2 rounded-l-md text-xs border border-input bg-input/30 text-muted-foreground'
                      aria-hidden
                    >
                      +91
                    </span>
                    <Input
                      id='mobileNumberMobile'
                      type='tel'
                      inputMode='numeric'
                      maxLength={10}
                      pattern='[0-9]{10}'
                      placeholder='Enter mobile number'
                      value={formData.mobileNumber}
                      onChange={e => {
                        const normalizedMobile = trimAndNormalizeMobile(e.target.value);
                        handleInputChange('mobileNumber', normalizedMobile);
                      }}
                      onBlur={() => validateField('mobileNumber')}
                      onPaste={e => {
                        e.preventDefault();
                        const pastedText = e.clipboardData.getData('text');
                        const normalizedMobile = trimAndNormalizeMobile(pastedText);
                        handleInputChange('mobileNumber', normalizedMobile);
                      }}
                      aria-invalid={!!errors.mobileNumber}
                      aria-describedby={
                        errors.mobileNumber ? 'mobileNumber-errorMobile' : 'mobileHelpMobile'
                      }
                      className='flex-1 rounded-l-none'
                      required
                      autoComplete='tel-national'
                    />
                  </div>
                  <p id='mobileHelpMobile' className='text-[11px] text-muted-foreground'>
                    Enter 10-digit mobile number.
                  </p>
                  {errors.mobileNumber && (
                    <p id='mobileNumber-errorMobile' className='text-xs text-red-600'>
                      {errors.mobileNumber}
                    </p>
                  )}
                  {apiErrors.mobileRegistration && (
                    <p className='text-xs text-red-600'>{apiErrors.mobileRegistration}</p>
                  )}
                </div>

                {/* Email ID */}
                <div className='space-y-2'>
                  <Label htmlFor='emailIdMobile' className='text-xs'>
                    Email ID <span className='text-destructive'>*</span>
                  </Label>
                  <Input
                    id='emailIdMobile'
                    type='email'
                    placeholder='Enter email ID'
                    value={formData.emailId}
                    onChange={e => {
                      const normalizedEmail = trimAndNormalizeEmail(e.target.value);
                      handleInputChange('emailId', normalizedEmail);
                    }}
                    onBlur={() => validateField('emailId')}
                    onPaste={e => {
                      e.preventDefault();
                      const pastedText = e.clipboardData.getData('text');
                      const normalizedEmail = trimAndNormalizeEmail(pastedText);
                      handleInputChange('emailId', normalizedEmail);
                    }}
                    aria-invalid={!!errors.emailId}
                    aria-describedby={errors.emailId ? 'emailId-errorMobile' : undefined}
                    required
                    autoComplete='email'
                  />
                  {errors.emailId && (
                    <p id='emailId-errorMobile' className='text-xs text-red-600'>
                      {errors.emailId}
                    </p>
                  )}
                  {apiErrors.emailRegistration && (
                    <p className='text-xs text-red-600'>{apiErrors.emailRegistration}</p>
                  )}
                  {apiErrors.registration && (
                    <p className='text-xs text-red-600'>{apiErrors.registration}</p>
                  )}
                </div>

                {/* Terms and Conditions */}
                <div className='flex items-start gap-2 pt-1'>
                  <Checkbox
                    id='agreeToTermsMobile'
                    className='border-slate-300'
                    checked={formData.agreeToTerms}
                    onCheckedChange={checked => handleInputChange('agreeToTerms', Boolean(checked))}
                    onBlur={() => validateField('agreeToTerms')}
                    required
                  />
                  <Label
                    htmlFor='agreeToTermsMobile'
                    className='block flex-1 min-w-0 text-left text-xs leading-relaxed text-muted-foreground'
                  >
                    <span className='mr-1'>I agree to edufund</span>
                    <a href='#' className='underline text-primary whitespace-nowrap mr-1'>
                      T&C
                    </a>
                    <span className='mr-1'>and</span>
                    <a href='#' className='underline text-primary whitespace-nowrap mr-1'>
                      Privacy Policy
                    </a>
                    <span>and agree to receive messages on WhatsApp.</span>
                  </Label>
                </div>
                {errors.agreeToTerms && (
                  <p className='text-xs text-red-600'>{errors.agreeToTerms}</p>
                )}

                {/* Continue Button */}
                <Button type='submit' className='w-full mt-4' disabled={!formData.agreeToTerms}>
                  Continue
                </Button>

                {/* Zod error summary below button */}
                {summaryVisible && Object.values(errors).filter(Boolean).length > 0 && (
                  <div
                    role='alert'
                    aria-live='polite'
                    className='mt-2 rounded-md border border-red-200 bg-red-50 text-red-700 p-2.5'
                  >
                    <div className='flex items-start justify-between gap-3'>
                      <div className='space-y-1'>
                        {Array.from(new Set(Object.values(errors).filter(Boolean))).map(
                          (msg, idx) => (
                            <p key={idx} className='text-xs'>
                              {msg}
                            </p>
                          )
                        )}
                      </div>
                      <button
                        type='button'
                        onClick={() => setSummaryVisible(false)}
                        className='shrink-0 inline-flex items-center justify-center h-5 w-5 rounded-md text-red-600 hover:bg-red-100'
                        aria-label='Dismiss errors'
                      >
                        ×
                      </button>
                    </div>
                  </div>
                )}

                {/* Login Link */}
                <div className=' pt-3'>
                  <p className='text-xs text-black'>
                    Already have an account?{' '}
                    <Link
                      to='/login'
                      className='font-medium underline underline-offset-2 text-primary'
                    >
                      Login
                    </Link>
                  </p>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Existing User Modal */}
          <ExistingUserModal
            isOpen={showExistingUserModal}
            onClose={closeExistingUserModal}
            onConfirmLogin={handleConfirmLogin}
          />
        </div>
      </div>
    </>
  );
}
