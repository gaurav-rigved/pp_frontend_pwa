import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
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
      <DialogContent className='max-w-[400px]'>
        <DialogHeader>
          <DialogTitle className='text-base'>Update Email Address</DialogTitle>
          <DialogDescription className='text-xs'>
            Enter correct email address to receive OTP
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className='space-y-4'>
          {/* <div className='space-y-2'>
            <Label className='text-xs'>Current Email Address</Label>
            <div className='flex items-center h-9 rounded-md px-3 border bg-gray-50'>
              <span className='text-sm text-gray-600'>{currentEmail}</span>
            </div>
          </div> */}

          <div className='space-y-2'>
            <Label htmlFor='newEmail' className='text-xs'>
              Email Address <span className='text-destructive'>*</span>
            </Label>
            <Input
              id='newEmail'
              type='email'
              placeholder='Enter new email address'
              value={newEmail}
              onChange={e => {
                const normalizedEmail = trimAndNormalizeEmail(e.target.value);
                setNewEmail(normalizedEmail);
                if (error) validateEmail(normalizedEmail);
              }}
              onBlur={() => validateEmail(newEmail)}
              className='h-9'
              disabled={isLoading}
              autoFocus
            />
            {error && <p className='text-xs text-destructive'>{error}</p>}
          </div>

          <div className='flex gap-2 pt-2'>
            <Button
              type='button'
              variant='outline'
              onClick={handleClose}
              className='flex-1 h-9 text-xs'
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              type='submit'
              className='flex-1 h-9 text-xs'
              disabled={isLoading || !!error || !newEmail}
            >
              {isLoading ? 'Updating...' : 'Update Email'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
