import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { ArrowLeft, AlertTriangle } from 'lucide-react';
import { useState } from 'react';
import { trimAndNormalizeEmail } from '@/utils/inputUtils';
import type { RegistrationErrorData } from '../services/signup.service';
import type { ApiError } from '@/types/errors';
import LogoSvg from '@/assets/logo/logo.svg';

interface EditOptionsStepProps {
  conflictData: RegistrationErrorData;
  currentEmail: string;
  currentMobile: string;
  editableEmail: string;
  setEditableEmail: (email: string) => void;
  onEditEmail: (newEmail: string) => void;
  onContinueWithExisting: () => void;
  onBackToRegistration: () => void;
  editEmailMutation: {
    isPending: boolean;
    error: ApiError | null;
  };
}

export function EditOptionsStep({
  conflictData,
  currentEmail,
  currentMobile,
  editableEmail,
  setEditableEmail,
  onEditEmail,
  onContinueWithExisting,
  onBackToRegistration,
  editEmailMutation,
}: EditOptionsStepProps) {
  const [emailError, setEmailError] = useState('');

  const validateEmail = (email: string) => {
    if (!email) {
      setEmailError('Email is required');
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError('Please enter a valid email address');
      return false;
    }
    if (email === currentEmail) {
      setEmailError('Please enter a different email address');
      return false;
    }
    setEmailError('');
    return true;
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const normalizedEmail = trimAndNormalizeEmail(e.target.value);
    setEditableEmail(normalizedEmail);
    if (emailError) validateEmail(normalizedEmail);
  };

  const handleSubmitNewEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(editableEmail)) return;
    onEditEmail(editableEmail);
  };

  return (
    <div className='w-full mx-auto px-3 sm:px-4'>
      <div className='text-center mb-4'>
        <img src={LogoSvg} alt='EduFund' className='h-6 mx-auto' />
      </div>

      <Card className='max-w-[530px] mx-auto bg-white'>
        <CardHeader className='p-5 pb-3'>
          <CardTitle className='text-base flex items-center gap-2'>
            <Button variant='ghost' size='sm' onClick={onBackToRegistration} className='p-1 h-auto'>
              <ArrowLeft className='w-4 h-4' />
            </Button>
            Account Conflict
          </CardTitle>
          <CardDescription className='text-xs'>
            This mobile number is already registered with a different email.
          </CardDescription>
        </CardHeader>
        <CardContent className='p-5 pt-3 space-y-4'>
          <Alert>
            <AlertTriangle className='h-4 w-4' />
            <AlertDescription className='text-sm'>
              Mobile number <strong>{currentMobile}</strong> is already registered with{' '}
              <strong>{conflictData.suggestion?.existingEmail}</strong>
            </AlertDescription>
          </Alert>

          {/* Option 1: Update Email */}
          <div className='space-y-3'>
            <h3 className='font-medium text-sm'>Option 1: Update Your Email</h3>
            <form onSubmit={handleSubmitNewEmail} className='space-y-3'>
              <div className='space-y-2'>
                <Label htmlFor='newEmail' className='text-xs'>
                  New email address <span className='text-destructive'>*</span>
                </Label>
                <Input
                  id='newEmail'
                  type='email'
                  placeholder='Enter new email address'
                  value={editableEmail}
                  onChange={handleEmailChange}
                  onBlur={() => validateEmail(editableEmail)}
                  aria-invalid={!!emailError}
                  required
                  disabled={editEmailMutation.isPending}
                />
                {emailError && <p className='text-xs text-destructive'>{emailError}</p>}
                {editEmailMutation.error && (
                  <p className='text-xs text-destructive'>
                    {editEmailMutation.error.message || 'Failed to update email'}
                  </p>
                )}
              </div>
              <Button
                type='submit'
                className='w-full h-9 text-xs'
                disabled={editEmailMutation.isPending || !!emailError || !editableEmail}
              >
                {editEmailMutation.isPending ? 'Updating...' : 'Update Email & Continue'}
              </Button>
            </form>
          </div>

          {/* Option 2: Continue with existing account */}
          <div className='space-y-3 pt-2 border-t'>
            <h3 className='font-medium text-sm'>Option 2: Use Existing Account</h3>
            <p className='text-xs text-muted-foreground'>
              If this is your account, you can sign in with your existing credentials.
            </p>
            <Button
              variant='outline'
              onClick={onContinueWithExisting}
              className='w-full h-9 text-xs'
            >
              Go to Sign In
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
