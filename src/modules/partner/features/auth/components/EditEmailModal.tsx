import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { trimAndNormalizeEmail } from '@/utils/inputUtils';

interface EditEmailModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (newEmail: string) => void;
  currentEmail: string;
  isLoading?: boolean;
}

export function EditEmailModal({
  isOpen,
  onClose,
  onSubmit,
  currentEmail,
  isLoading = false,
}: EditEmailModalProps) {
  const [newEmail, setNewEmail] = useState('');
  const [error, setError] = useState('');

  const validateEmail = (email: string) => {
    if (!email) {
      setError('Email address is required');
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address');
      return false;
    }
    if (email === currentEmail) {
      setError('Please enter a different email address');
      return false;
    }
    setError('');
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(newEmail)) return;
    onSubmit(newEmail);
  };

  const handleClose = () => {
    setNewEmail('');
    setError('');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className='max-w-[400px] p-6 bg-white rounded-xl backdrop-blur-sm'>
        <DialogHeader className='pb-0'>
          <DialogTitle className='text-xl font-semibold pt-7'>Update email address</DialogTitle>
          <p className='text-sm text-gray-600 mt-0'>Enter correct email address to receive OTP</p>
        </DialogHeader>

        <form onSubmit={handleSubmit} className='space-y-4 mt-4'>
          <div className='space-y-2'>
            <Label htmlFor='newEmail' className='text-sm'>
              Email address <span className='text-red-500'>*</span>
            </Label>
            <Input
              id='newEmail'
              type='email'
              placeholder='Enter email address'
              value={newEmail}
              onChange={e => {
                const normalizedEmail = trimAndNormalizeEmail(e.target.value);
                setNewEmail(normalizedEmail);
                if (error) validateEmail(normalizedEmail);
              }}
              onBlur={() => validateEmail(newEmail)}
              className='h-10 focus-visible:ring-0 focus-visible:ring-offset-0'
              disabled={isLoading}
              autoFocus
            />
            {error && <p className='text-xs text-destructive'>{error}</p>}
          </div>
        </form>

        <div className='mt-6 pb-7'>
          <Button
            onClick={handleSubmit}
            disabled={isLoading || !!error || !newEmail}
            className='w-full'
          >
            {isLoading ? 'Updating...' : 'Continue'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
