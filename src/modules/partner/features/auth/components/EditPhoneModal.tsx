import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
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
      <DialogContent className='max-w-[400px] p-6 bg-white rounded-xl backdrop-blur-sm'>
        <DialogHeader className='pb-0'>
          <DialogTitle className='text-xl font-semibold pt-7'>Update mobile number</DialogTitle>
          <p className='text-sm text-gray-600 mt-0'>Enter correct mobile number to receive OTP</p>
        </DialogHeader>

        <form onSubmit={handleSubmit} className='space-y-4 mt-4'>
          <div className='space-y-2'>
            <Label htmlFor='newPhone' className='text-sm'>
              Mobile number <span className='text-red-500'>*</span>
            </Label>
            <div
              className={cn(
                'flex items-center h-10 rounded-md px-3 border border-gray-200 bg-white focus-within:border-gray-200',
                error ? 'border-red-500' : ''
              )}
            >
              <span className='select-none text-sm text-gray-600 pr-3'>+91</span>
              <div className='w-px h-6 bg-gray-300 mr-3'></div>
              <Input
                id='newPhone'
                type='tel'
                inputMode='numeric'
                maxLength={10}
                placeholder='8765438766'
                value={newPhone}
                onChange={e => {
                  const normalizedPhone = trimAndNormalizeMobile(e.target.value);
                  setNewPhone(normalizedPhone);
                  if (error) validatePhone(normalizedPhone);
                }}
                onBlur={() => validatePhone(newPhone)}
                className='flex-1 h-full border-0 bg-transparent rounded-none focus-visible:outline-none focus-visible:ring-0 focus-visible:border-0 text-sm'
                disabled={isLoading}
                autoFocus
              />
            </div>
            {error && <p className='text-xs text-destructive'>{error}</p>}
          </div>
        </form>

        <div className='mt-6 pb-7'>
          <Button
            onClick={handleSubmit}
            disabled={isLoading || !!error || !newPhone}
            className='w-full'
          >
            {isLoading ? 'Updating...' : 'Continue'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
