import { useState } from 'react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { X } from 'lucide-react';

interface ChangeRmProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentRm?: string;
  onSubmit?: (newRm: string) => void;
}

const AVAILABLE_RMS = [
  { value: 'sayali-gupta', label: 'Sayali Gupta' },
  { value: 'rahul-mahajan', label: 'Rahul Mahajan' },
  { value: 'priya-sharma', label: 'Priya Sharma' },
  { value: 'amit-patel', label: 'Amit Patel' },
];

export function ChangeRm({
  open,
  onOpenChange,
  currentRm = 'Shloka Mehta',
  onSubmit,
}: ChangeRmProps) {
  const [selectedRm, setSelectedRm] = useState('sayali-gupta');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const selectedRmLabel = AVAILABLE_RMS.find(rm => rm.value === selectedRm)?.label;
    if (selectedRmLabel) {
      onSubmit?.(selectedRmLabel);
    }
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className='w-full max-w-[445px] rounded-2xl border border-[#EDEEF0] bg-white p-10'
      >
        <div className='flex flex-col gap-6'>
          <div className='flex items-center justify-between'>
            <DialogTitle className='text-lg font-semibold text-[#06080E]'>Change RM</DialogTitle>
            <button
              type='button'
              onClick={() => onOpenChange(false)}
              className='rounded-sm p-1 text-[#5D5F66] opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-[#2F52EB]/40 focus:ring-offset-2'
              aria-label='Close'
            >
              <X className='h-4 w-4' />
            </button>
          </div>

          <form onSubmit={handleSubmit} className='flex flex-col gap-6'>
            <div className='flex flex-col gap-3'>
              <div className='flex flex-col gap-2.5'>
                <label htmlFor='currentRm' className='text-sm font-medium text-[#5D5F66]'>
                  Current RM
                </label>
                <Input
                  id='currentRm'
                  value={currentRm}
                  readOnly
                  className='h-[41px] border-[#EDEEF0] bg-[#F5F5F5] text-sm text-[#353740] cursor-not-allowed'
                />
              </div>

              <div className='flex flex-col gap-2.5'>
                <label htmlFor='newRm' className='text-sm font-medium text-[#5D5F66]'>
                  New RM
                </label>
                <Select value={selectedRm} onValueChange={setSelectedRm}>
                  <SelectTrigger
                    id='newRm'
                    className='h-[41px] w-full border-[#EDEEF0] bg-white text-sm text-[#353740]'
                  >
                    <SelectValue placeholder='Select new RM' />
                  </SelectTrigger>
                  <SelectContent>
                    {AVAILABLE_RMS.map(rm => (
                      <SelectItem key={rm.value} value={rm.value}>
                        {rm.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className='flex justify-end'>
              <Button
                type='submit'
                className='h-12 rounded-md bg-[#2F52EB] px-8 text-base font-semibold text-white transition-colors hover:bg-[#2F52EB]/90'
              >
                Save
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
