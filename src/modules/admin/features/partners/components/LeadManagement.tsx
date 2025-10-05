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
import { Calendar, ChevronUp, ChevronDown, X } from 'lucide-react';

interface LeadManagementProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  partnerStatus?: string;
  rmName?: string;
  followUpDate?: string;
  notes?: string;
  onSubmit?: (data: LeadManagementData) => void;
}

interface LeadManagementData {
  partnerStatus: string;
  rmName: string;
  followUpDate: string;
  notes: string;
}

const PARTNER_STATUSES = [
  { value: 'interested', label: 'Interested' },
  { value: 'not-interested', label: 'Not Interested' },
  { value: 'follow-up', label: 'Follow Up' },
  { value: 'converted', label: 'Converted' },
];

const RM_OPTIONS = [
  { value: 'shloka-mehta', label: 'Shloka Mehta' },
  { value: 'sayali-gupta', label: 'Sayali Gupta' },
  { value: 'rahul-mahajan', label: 'Rahul Mahajan' },
  { value: 'priya-sharma', label: 'Priya Sharma' },
];

const APPLICATION_LOG_ENTRIES = [
  'Follow Up 1 set for 12 Oct 2025 on DD:MM:YYYY:HH:MM by Yash Gupta',
  'DD:MM:YYYYHH:MM by Yash Gupta',
  'DD:MM:YYYYHH:MM by Yash Gupta',
];

export function LeadManagement({
  open,
  onOpenChange,
  partnerStatus = 'interested',
  rmName = 'shloka-mehta',
  followUpDate = '12 Oct 2025',
  notes = '',
  onSubmit,
}: LeadManagementProps) {
  const [formData, setFormData] = useState<LeadManagementData>({
    partnerStatus,
    rmName,
    followUpDate,
    notes,
  });
  const [applicationLogExpanded, setApplicationLogExpanded] = useState(true);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit?.(formData);
    onOpenChange(false);
  };

  const handleInputChange = (field: keyof LeadManagementData, value: string) => {
    setFormData(previous => ({
      ...previous,
      [field]: value,
    }));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className='w-full max-w-[578px] rounded-2xl border border-[#EDEEF0] bg-white p-10'
      >
        <div className='flex flex-col gap-6'>
          <div className='flex items-center justify-between'>
            <DialogTitle className='text-lg font-semibold text-[#06080E]'>
              Lead management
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
            <div className='flex flex-col gap-3'>
              <div className='grid gap-3 md:grid-cols-2'>
                <div className='flex flex-col gap-2.5'>
                  <label htmlFor='partnerStatus' className='text-sm font-medium text-[#5D5F66]'>
                    Partner status
                  </label>
                  <Select
                    value={formData.partnerStatus}
                    onValueChange={value => handleInputChange('partnerStatus', value)}
                  >
                    <SelectTrigger
                      id='partnerStatus'
                      className='h-[41px] w-full border-[#EDEEF0] bg-white text-sm text-[#353740]'
                    >
                      <SelectValue placeholder='Select partner status' />
                    </SelectTrigger>
                    <SelectContent>
                      {PARTNER_STATUSES.map(status => (
                        <SelectItem key={status.value} value={status.value}>
                          {status.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className='flex flex-col gap-2.5'>
                  <label htmlFor='rmName' className='text-sm font-medium text-[#5D5F66]'>
                    RM name
                  </label>
                  <Select
                    value={formData.rmName}
                    onValueChange={value => handleInputChange('rmName', value)}
                  >
                    <SelectTrigger
                      id='rmName'
                      className='h-[41px] w-full border-[#EDEEF0] bg-white text-sm text-[#353740]'
                    >
                      <SelectValue placeholder='Select RM' />
                    </SelectTrigger>
                    <SelectContent>
                      {RM_OPTIONS.map(rm => (
                        <SelectItem key={rm.value} value={rm.value}>
                          {rm.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className='flex flex-col gap-2'>
                <div className='flex flex-col gap-2.5'>
                  <label htmlFor='followUpDate' className='text-sm font-medium text-[#5D5F66]'>
                    Follow-up
                  </label>
                  <div className='flex items-center gap-2'>
                    <div className='relative flex-1'>
                      <Input
                        id='followUpDate'
                        value={formData.followUpDate}
                        onChange={event => handleInputChange('followUpDate', event.target.value)}
                        className='h-[41px] border-[#EDEEF0] bg-white pr-10 text-sm text-[#353740]'
                      />
                      <Calendar className='pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#2F52EB]' />
                    </div>
                    <button
                      type='button'
                      onClick={() => setApplicationLogExpanded(!applicationLogExpanded)}
                      className='flex items-center gap-2 text-sm font-semibold text-[#2F52EB] transition-colors hover:text-[#2F52EB]/80'
                    >
                      Application log
                      {applicationLogExpanded ? (
                        <ChevronUp className='h-[18px] w-[18px]' />
                      ) : (
                        <ChevronDown className='h-[18px] w-[18px]' />
                      )}
                    </button>
                  </div>
                </div>

                {applicationLogExpanded && (
                  <div className='flex items-center gap-3 rounded-md border border-[#EDEEF0] bg-[#F5F5F5] p-3'>
                    <div className='flex flex-1 flex-col gap-2'>
                      {APPLICATION_LOG_ENTRIES.map((entry, index) => (
                        <div key={index} className='text-xs font-semibold text-[#7D7D7D]'>
                          {entry}
                        </div>
                      ))}
                    </div>
                    <div className='flex h-20 w-20 -rotate-90 items-end'>
                      <div className='h-1.5 w-full rounded-full bg-[#EDEEF0]'>
                        <div className='h-full w-[38%] rounded-full bg-[#E91C8F]' />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className='flex flex-col gap-2.5'>
                <label htmlFor='notes' className='text-sm font-medium text-[#5D5F66]'>
                  Notes
                </label>
                <Input
                  id='notes'
                  value={formData.notes}
                  onChange={event => handleInputChange('notes', event.target.value)}
                  placeholder='Lorem ipsum dolor sit amet consectetur. Montes donec scelerisque tincidunt purus quam sed sem sociis.'
                  className='h-[41px] border-[#EDEEF0] bg-white text-sm text-[#353740]'
                />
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
