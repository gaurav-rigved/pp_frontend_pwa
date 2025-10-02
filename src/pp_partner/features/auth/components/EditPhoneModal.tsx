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
import { cn } from '@/lib/utils';
import { trimAndNormalizeMobile } from '@/utils/inputUtils';

interface EditPhoneModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (newPhone: string) => void;
  currentPhone: string;
  isLoading?: boolean;
}

export function EditPhoneModal({
  isOpen,
  onClose,
  onSubmit,
  isLoading = false,
}: EditPhoneModalProps) {
  const [newPhone, setNewPhone] = useState('');
  const [error, setError] = useState('');

  const validatePhone = (phone: string) => {
    if (!phone) {
      setError('Mobile number is required');
      return false;
    }
    if (phone.length !== 10) {
      setError('Mobile number must be 10 digits');
      return false;
    }
    if (!/^\d{10}$/.test(phone)) {
      setError('Mobile number must contain only digits');
      return false;
    }
    setError('');
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validatePhone(newPhone)) return;
    onSubmit(newPhone);
  };

  const handleClose = () => {
    setNewPhone('');
    setError('');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className='max-w-[400px]'>
        <DialogHeader>
          <DialogTitle className='text-base'>Update Mobile Number</DialogTitle>
          <DialogDescription className='text-xs'>
            Enter correct mobile number to receive OTP
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className='space-y-4'>
          {/* <div className='space-y-2'>
            <Label className='text-xs'>Current Mobile Number</Label>
            <div className='flex items-center h-9 rounded-md px-2 border bg-gray-50'>
              <span className='select-none text-xs text-muted-foreground pr-2'>+91</span>
              <span className='text-sm text-gray-600'>{currentPhone.replace('+91', '')}</span>
            </div>
          </div> */}

          <div className='space-y-2'>
            <Label htmlFor='newPhone' className='text-xs'>
              Mobile Number <span className='text-destructive'>*</span>
            </Label>
            <div
              className={cn(
                'flex items-center h-9 rounded-md px-2 border bg-white',
                error ? 'border-red-500' : 'border-input'
              )}
            >
              <span className='select-none text-xs text-muted-foreground pr-2'>+91</span>
              <Input
                id='newPhone'
                type='tel'
                inputMode='numeric'
                maxLength={10}
                placeholder='Enter new mobile number'
                value={newPhone}
                onChange={e => {
                  const normalizedPhone = trimAndNormalizeMobile(e.target.value);
                  setNewPhone(normalizedPhone);
                  if (error) validatePhone(normalizedPhone);
                }}
                onBlur={() => validatePhone(newPhone)}
                className='flex-1 h-full border-0 bg-transparent rounded-none focus-visible:outline-none focus-visible:ring-0'
                disabled={isLoading}
                autoFocus
              />
            </div>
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
              disabled={isLoading || !!error || !newPhone}
            >
              {isLoading ? 'Updating...' : 'Update Mobile'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
