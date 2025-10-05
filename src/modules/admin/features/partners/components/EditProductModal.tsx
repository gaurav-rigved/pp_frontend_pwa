import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Calendar, X } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  revenueSharing: string;
  lastUpdated: string;
  enabled: boolean;
  isNewUser?: boolean; // Flag to indicate if this is a new user's first time setting up commission
}

interface EditProductModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product: Product | null;
  onSubmit?: (data: { newCommission: string; effectiveMonth?: string; reason?: string }) => void;
}

const DEFAULT_REASONS = [
  'Performance improvement',
  'Market conditions change',
  'Partner milestone achievement',
  'Contract renewal',
  'Competitive adjustment',
  'Business expansion',
  'Quality enhancement',
  'Volume increase',
];

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export function EditProductModal({ open, onOpenChange, product, onSubmit }: EditProductModalProps) {
  const [formData, setFormData] = useState({
    newCommission: '',
    effectiveMonth: '',
    reason: '',
  });

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // For new users, only submit newCommission
    if (product?.isNewUser) {
      onSubmit?.({ newCommission: formData.newCommission });
    } else {
      // For existing users, submit all fields
      onSubmit?.(formData);
    }

    onOpenChange(false);
    // Reset form
    setFormData({
      newCommission: '',
      effectiveMonth: '',
      reason: '',
    });
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(previous => ({
      ...previous,
      [field]: value,
    }));
  };

  // Mock history data - in real app this would come from props or API
  const mockHistory = [
    {
      id: 1,
      change:
        'Revenue sharing changed from 80% to 90% on 09/09/2025 by Yash Gupta due to Reason 1.',
    },
    {
      id: 2,
      change:
        'Revenue sharing changed from 70% to 80% on 09/09/2023 by Yash Gupta due to Reason 2.',
    },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogPortal>
        <DialogOverlay className='bg-black/50 backdrop-blur-sm' />
        <DialogContent
          showCloseButton={false}
          className='!w-[445px] !max-w-[445px] max-h-[90vh] overflow-y-auto rounded-2xl border border-[#EDEEF0] bg-white p-10'
        >
          <div className='flex flex-col gap-6'>
            {/* Header */}
            <div className='flex items-center justify-between'>
              <DialogTitle className='text-lg font-semibold text-[#06080E]'>
                Revenue sharing for {product?.name || 'Product'}
              </DialogTitle>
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
              {/* Current commission (read-only) */}
              <div className='flex flex-col gap-2'>
                <label className='text-sm font-medium text-[#5D5F66]'>Current commission</label>
                <div className='h-[41px] rounded-md border border-[#EDEEF0] bg-[#F5F5F5] px-3 py-2.5 flex items-center'>
                  <span className='text-sm text-[#353740]'>
                    {product?.isNewUser ? 'Not assigned' : product?.revenueSharing || '80%'}
                  </span>
                </div>
              </div>

              {/* New commission - full width for new users, half width for existing users */}
              <div className={product?.isNewUser ? 'flex flex-col gap-2' : 'flex gap-3'}>
                {/* New commission */}
                <div className={`flex flex-col gap-2 ${product?.isNewUser ? 'w-full' : 'flex-1'}`}>
                  <label className='text-sm font-medium text-[#5D5F66]'>
                    New commission (in %)
                  </label>
                  <Input
                    type='text'
                    placeholder='90%'
                    value={formData.newCommission}
                    onChange={e => handleInputChange('newCommission', e.target.value)}
                    className='h-[41px] border-[#EDEEF0] text-sm text-[#353740]'
                  />
                </div>

                {/* Effective month - only show for existing users */}
                {!product?.isNewUser && (
                  <div className='flex flex-col gap-2 flex-1'>
                    <label className='text-sm font-medium text-[#5D5F66]'>Effective month</label>
                    <div className='relative'>
                      <Select
                        value={formData.effectiveMonth}
                        onValueChange={value => handleInputChange('effectiveMonth', value)}
                      >
                        <SelectTrigger className='h-[41px] border-[#EDEEF0] text-sm text-[#9EA0A6]'>
                          <SelectValue placeholder='Select month' />
                        </SelectTrigger>
                        <SelectContent>
                          {MONTHS.map(month => (
                            <SelectItem key={month} value={month}>
                              {month}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Calendar className='absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#2F52EB] pointer-events-none' />
                    </div>
                  </div>
                )}
              </div>

              {/* Reason - only show for existing users */}
              {!product?.isNewUser && (
                <div className='flex flex-col gap-2'>
                  <label className='text-sm font-medium text-[#5D5F66]'>Reason</label>
                  <Select
                    value={formData.reason}
                    onValueChange={value => handleInputChange('reason', value)}
                  >
                    <SelectTrigger className='h-[41px] border-[#EDEEF0] text-sm text-[#353740]'>
                      <SelectValue placeholder='Select reason' />
                    </SelectTrigger>
                    <SelectContent>
                      {DEFAULT_REASONS.map(reason => (
                        <SelectItem key={reason} value={reason}>
                          {reason}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {/* History section - only show for existing users */}
              {!product?.isNewUser && (
                <div className='flex flex-col gap-4'>
                  <div className='flex flex-col gap-2'>
                    <div className='text-sm text-[#7C7E84] font-light'>
                      <ol className='list-decimal list-inside space-y-2'>
                        {mockHistory.map(item => (
                          <li key={item.id} className='leading-[1.5]'>
                            {item.change}
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                </div>
              )}

              {/* Save button */}
              <Button
                type='submit'
                className='h-12 rounded-md bg-[#2F52EB] px-8 text-base font-semibold text-white transition-colors hover:bg-[#2F52EB]/90'
              >
                Save
              </Button>
            </form>
          </div>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  );
}
