import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { trimAndNormalizeMobile } from '@/utils/inputUtils';

interface UpdateDialogProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'mobile' | 'email';
  onUpdate: (newValue: string) => void;
}

export function UpdateDialog({ isOpen, onClose, type, onUpdate }: UpdateDialogProps) {
  const [newValue, setNewValue] = useState('');

  const handleUpdate = () => {
    if (type === 'mobile') {
      onUpdate(`+91${newValue}`);
    } else {
      onUpdate(newValue);
    }
    onClose();
  };

  const isDisabled = type === 'mobile' ? newValue.length !== 10 : !newValue.includes('@');

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className='max-w-[400px] p-6 bg-white rounded-xl backdrop-blur-sm'>
        <DialogHeader className='pb-0'>
          <DialogTitle className='text-xl font-semibold pt-7'>
            Update {type === 'mobile' ? 'mobile number' : 'email address'}
          </DialogTitle>
          <p className='text-sm text-gray-600 mt-0'>
            Enter correct {type === 'mobile' ? 'mobile number' : 'email address'} to receive OTP
          </p>
        </DialogHeader>

        <div className='space-y-4 mt-4'>
          <div className='space-y-2'>
            <Label htmlFor={type} className='text-sm'>
              {type === 'mobile' ? 'Mobile number' : 'Email address'}{' '}
              <span className='text-red-500'>*</span>
            </Label>

            {type === 'mobile' ? (
              <div className='flex items-center h-10 rounded-md px-3 border border-gray-200 bg-white focus-within:border-gray-200'>
                <span className='select-none text-sm text-gray-600 pr-3'>+91</span>
                <div className='w-px h-6 bg-gray-300 mr-3'></div>
                <Input
                  id='mobile'
                  type='tel'
                  inputMode='numeric'
                  maxLength={10}
                  placeholder='8765438766'
                  value={newValue}
                  onChange={e => {
                    const normalizedMobile = trimAndNormalizeMobile(e.target.value);
                    setNewValue(normalizedMobile);
                  }}
                  className='flex-1 h-full border-0 bg-transparent rounded-none focus-visible:outline-none focus-visible:ring-0 focus-visible:border-0 text-sm'
                />
              </div>
            ) : (
              <Input
                id='email'
                type='email'
                placeholder='Enter email address'
                value={newValue}
                onChange={e => setNewValue(e.target.value)}
                className='h-10 focus-visible:ring-0 focus-visible:ring-offset-0'
              />
            )}
          </div>
        </div>

        <div className='mt-6 pb-7'>
          <Button onClick={handleUpdate} disabled={isDisabled} className='w-full '>
            Continue
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
