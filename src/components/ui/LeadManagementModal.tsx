import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogOverlay,
  DialogPortal,
} from '@/components/ui/dialog';
import { X, Send, FileText, Calendar, ChevronDown } from 'lucide-react';
import { toast } from 'sonner';

// TypeScript interfaces
interface Applicant {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  mobileNo: string;
  loanRequired: string;
  applicantSource: string;
  targetIntake: string;
  countryOfStudy: string;
  course: string;
  loanRM: string;
  loanAdvisor: string;
  applicationStatus: string;
  lenderStatus: string;
  reLoginCount: number;
  city: string;
  admitStatus: string;
  programOfStudy: string;
  followUpAt: string;
  createdDate: string;
  applicationId: string;
}

interface LeadManagementFormData {
  referredBy: string;
  referralLink: string;
  duplicateAttempts: number;
  lastAttempt: string;
  reLoginCount: number;
  applicationStatus: string;
  conversionScore: number;
  fundabilityScore: number;
  admitStatus: string;
  followUp: string;
  rmName: string;
  loanAdvisor: string;
  notes: string;
}

interface LeadManagementModalProps {
  isOpen: boolean;
  onClose: () => void;
  applicant: Applicant;
}

// Main Lead Management Modal Component
const LeadManagementModal: React.FC<LeadManagementModalProps> = ({
  isOpen,
  onClose,
  applicant
}) => {
  const [formData, setFormData] = useState<LeadManagementFormData>({
    referredBy: 'RALH10231',
    referralLink: 'https://educationfund.test-app.link/e/bCAqpjtdiRb',
    duplicateAttempts: 0,
    lastAttempt: '12 Aug 2025',
    reLoginCount: 0,
    applicationStatus: 'Interested',
    conversionScore: 4,
    fundabilityScore: 4,
    admitStatus: 'Waitlisted',
    followUp: '12 Oct 2025',
    rmName: 'Aniruddha Sawant',
    loanAdvisor: 'Aniruddha Sawant',
    notes:
      'Lorem ipsum dolor sit amet consectetur. Montes donec scelerisque tincidunt purus quam sed sem sociis. Quam mus est id ipsum lacus. Aenean neque fermentum ac sagittis.',
  });

  const handleInputChange = (field: keyof LeadManagementFormData, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSave = () => {
    toast.success('Lead management data saved successfully');
    onClose();
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(formData.referralLink);
    toast.success('Referral link copied to clipboard');
  };

  const handleSendDocumentLink = () => {
    toast.success('Document upload link sent to student');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogPortal>
        <DialogOverlay className='bg-[#06080e] opacity-60' />
        <DialogContent className='w-[980px] max-h-[90vh] overflow-y-auto p-[40px] bg-white rounded-[16px]'>
          <DialogHeader className='flex flex-row items-center justify-between mb-[24px]'>
            <DialogTitle className='text-[18px] font-semibold text-[#06080e] leading-[1.5] w-[222px] h-[28px] flex items-center'>
              Applicant details
            </DialogTitle>
            <Button
              variant='ghost'
              size='sm'
              onClick={onClose}
              className='h-4 w-4 p-0 hover:bg-gray-100'
            >
              <X className='h-4 w-4' />
            </Button>
          </DialogHeader>

          <div className='space-y-[24px]'>
            {/* First Row */}
            <div className='grid grid-cols-3 gap-[12px]'>
              <div className='space-y-[10px]'>
                <label className='text-[14px] font-medium text-[#5d5f66] leading-[1.5] pb-[10px]'>
                  Referred by
                </label>
                <Input
                  value={formData.referredBy}
                  onChange={e => handleInputChange('referredBy', e.target.value)}
                  className='h-[41px] rounded-[6px] border-[#edeef0] shadow-[0px_1px_0.5px_0.05px_rgba(29,41,61,0.02)]'
                />
              </div>
              <div className='space-y-[10px]'>
                <label className='text-[14px] font-medium text-[#5d5f66] leading-[1.5] pb-[10px]'>
                  Referral link
                </label>
                <div className='relative'>
                  <Input
                    value={formData.referralLink}
                    onChange={e => handleInputChange('referralLink', e.target.value)}
                    className='h-[41px] bg-[#f5f5f5] pr-10 rounded-[6px] border-[#edeef0] shadow-[0px_1px_0.5px_0.05px_rgba(29,41,61,0.02)]'
                    readOnly
                  />
                  <Button
                    variant='ghost'
                    size='sm'
                    onClick={handleCopyLink}
                    className='absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0'
                  >
                    <FileText className='h-4 w-4 text-[#2f52eb]' />
                  </Button>
                </div>
              </div>
              <div className='space-y-[10px]'>
                <label className='text-[14px] font-medium text-[#5d5f66] leading-[1.5] pb-[10px]'>
                  Duplicate attempts
                </label>
                <Input
                  value={formData.duplicateAttempts}
                  onChange={e =>
                    handleInputChange('duplicateAttempts', parseInt(e.target.value) || 0)
                  }
                  className='h-[41px] bg-[#f5f5f5] rounded-[6px] border-[#edeef0] shadow-[0px_1px_0.5px_0.05px_rgba(29,41,61,0.02)]'
                  readOnly
                />
              </div>
            </div>

            {/* Second Row */}
            <div className='grid grid-cols-3 gap-[12px]'>
              <div className='space-y-[10px]'>
                <label className='text-[14px] font-medium text-[#5d5f66] leading-[1.5] pb-[10px]'>
                  Last attempt
                </label>
                <div className='relative'>
                  <Input
                    value={formData.lastAttempt}
                    onChange={e => handleInputChange('lastAttempt', e.target.value)}
                    className='h-[41px] pr-10 rounded-[6px] border-[#edeef0] shadow-[0px_1px_0.5px_0.05px_rgba(29,41,61,0.02)]'
                  />
                  <Calendar className='absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#5d5f66]' />
                </div>
              </div>
              <div className='space-y-[10px]'>
                <label className='text-[14px] font-medium text-[#5d5f66] leading-[1.5] pb-[10px]'>
                  Re-login count
                </label>
                <Input
                  value={formData.reLoginCount}
                  onChange={e => handleInputChange('reLoginCount', parseInt(e.target.value) || 0)}
                  className='h-[41px] bg-[#f5f5f5] rounded-[6px] border-[#edeef0] shadow-[0px_1px_0.5px_0.05px_rgba(29,41,61,0.02)]'
                  readOnly
                />
              </div>
              <div className='space-y-[10px]'>
                <label className='text-[14px] font-medium text-[#5d5f66] leading-[1.5] pb-[10px]'>
                  Application status
                </label>
                <Select
                  value={formData.applicationStatus}
                  onValueChange={value => handleInputChange('applicationStatus', value)}
                >
                  <SelectTrigger className='h-[41px] rounded-[6px] border-[#edeef0] shadow-[0px_1px_0.5px_0.05px_rgba(29,41,61,0.02)]'>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='Interested'>Interested</SelectItem>
                    <SelectItem value='Applied'>Applied</SelectItem>
                    <SelectItem value='Approved'>Approved</SelectItem>
                    <SelectItem value='Rejected'>Rejected</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Third Row */}
            <div className='grid grid-cols-3 gap-[12px]'>
              <div className='space-y-[10px]'>
                <label className='text-[14px] font-medium text-[#5d5f66] leading-[1.5] pb-[10px]'>
                  Conversion Score
                </label>
                <Select
                  value={formData.conversionScore.toString()}
                  onValueChange={value => handleInputChange('conversionScore', parseInt(value))}
                >
                  <SelectTrigger className='h-[41px] rounded-[6px] border-[#edeef0] shadow-[0px_1px_0.5px_0.05px_rgba(29,41,61,0.02)]'>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='1'>1</SelectItem>
                    <SelectItem value='2'>2</SelectItem>
                    <SelectItem value='3'>3</SelectItem>
                    <SelectItem value='4'>4</SelectItem>
                    <SelectItem value='5'>5</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className='space-y-[10px]'>
                <label className='text-[14px] font-medium text-[#5d5f66] leading-[1.5] pb-[10px]'>
                  Fundability Score
                </label>
                <Select
                  value={formData.fundabilityScore.toString()}
                  onValueChange={value => handleInputChange('fundabilityScore', parseInt(value))}
                >
                  <SelectTrigger className='h-[41px] rounded-[6px] border-[#edeef0] shadow-[0px_1px_0.5px_0.05px_rgba(29,41,61,0.02)]'>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='1'>1</SelectItem>
                    <SelectItem value='2'>2</SelectItem>
                    <SelectItem value='3'>3</SelectItem>
                    <SelectItem value='4'>4</SelectItem>
                    <SelectItem value='5'>5</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className='space-y-[10px]'>
                <label className='text-[14px] font-medium text-[#5d5f66] leading-[1.5] pb-[10px]'>
                  Admit status
                </label>
                <Select
                  value={formData.admitStatus}
                  onValueChange={value => handleInputChange('admitStatus', value)}
                >
                  <SelectTrigger className='h-[41px] rounded-[6px] border-[#edeef0] shadow-[0px_1px_0.5px_0.05px_rgba(29,41,61,0.02)]'>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='Admitted'>Admitted</SelectItem>
                    <SelectItem value='Waitlisted'>Waitlisted</SelectItem>
                    <SelectItem value='Rejected'>Rejected</SelectItem>
                    <SelectItem value='Conditional'>Conditional</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Fourth Row */}
            <div className='grid grid-cols-3 gap-[12px]'>
              <div className='space-y-[8px]'>
                <div className='space-y-[10px]'>
                  <label className='text-[14px] font-medium text-[#5d5f66] leading-[1.5] pb-[10px]'>
                    Follow-up
                  </label>
                  <div className='relative'>
                    <Input
                      value={formData.followUp}
                      onChange={e => handleInputChange('followUp', e.target.value)}
                      className='h-[41px] pr-10 rounded-[6px] border-[#edeef0] shadow-[0px_1px_0.5px_0.05px_rgba(29,41,61,0.02)]'
                    />
                    <Calendar className='absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#5d5f66]' />
                  </div>
                </div>
                <div className='flex gap-[8px] items-center'>
                  <Button
                    variant='ghost'
                    className='text-[#2f52eb] p-0 h-auto text-[14px] font-semibold leading-[1.5]'
                  >
                    Application log
                  </Button>
                  <ChevronDown className='h-[18px] w-[18px] text-[#2f52eb]' />
                </div>
              </div>
              <div className='space-y-[10px]'>
                <label className='text-[14px] font-medium text-[#5d5f66] leading-[1.5] pb-[10px]'>
                  RM Name
                </label>
                <Input
                  value={formData.rmName}
                  onChange={e => handleInputChange('rmName', e.target.value)}
                  className='h-[41px] bg-[#f5f5f5] rounded-[6px] border-[#edeef0] shadow-[0px_1px_0.5px_0.05px_rgba(29,41,61,0.02)]'
                  readOnly
                />
              </div>
              <div className='space-y-[10px]'>
                <label className='text-[14px] font-medium text-[#5d5f66] leading-[1.5] pb-[10px]'>
                  Loan advisor
                </label>
                <Select
                  value={formData.loanAdvisor}
                  onValueChange={value => handleInputChange('loanAdvisor', value)}
                >
                  <SelectTrigger className='h-[41px] rounded-[6px] border-[#edeef0] shadow-[0px_1px_0.5px_0.05px_rgba(29,41,61,0.02)]'>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='Aniruddha Sawant'>Aniruddha Sawant</SelectItem>
                    <SelectItem value='Shloka Mehta'>Shloka Mehta</SelectItem>
                    <SelectItem value='Mike Johnson'>Mike Johnson</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Notes */}
            <div className='space-y-[10px]'>
              <label className='text-[14px] font-medium text-[#5d5f66] leading-[1.5] pb-[10px]'>
                Notes
              </label>
              <Textarea
                value={formData.notes}
                onChange={e => handleInputChange('notes', e.target.value)}
                className='min-h-[100px] resize-none rounded-[6px] border-[#edeef0] shadow-[0px_1px_0.5px_0.05px_rgba(29,41,61,0.02)]'
                placeholder='Enter notes here...'
              />
            </div>

            {/* Action Buttons */}
            <div className='flex items-end justify-between pt-[32px]'>
              <div className='flex flex-col gap-[12px]'>
                <div className='flex items-center gap-[4px]'>
                  <Button
                    variant='ghost'
                    onClick={handleSendDocumentLink}
                    className='text-[#2f52eb] p-0 h-auto text-[14px] font-semibold leading-[1.5]'
                  >
                    Send document upload link to the student
                  </Button>
                  <Send className='h-[20px] w-[20px] text-[#2f52eb]' />
                </div>
                <div className='flex items-center gap-[4px]'>
                  <Button
                    variant='ghost'
                    onClick={handleCopyLink}
                    className='text-[#2f52eb] p-0 h-auto text-[14px] font-semibold leading-[1.5]'
                  >
                    Copy link
                  </Button>
                  <FileText className='h-[20px] w-[20px] text-[#2f52eb]' />
                </div>
              </div>
              <Button
                onClick={handleSave}
                className='bg-[#2f52eb] hover:bg-[#1e3a8a] text-white px-[32px] py-[12px] rounded-[6px] text-[16px] font-semibold leading-[1.5]'
              >
                Save
              </Button>
            </div>
          </div>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  );
};

export default LeadManagementModal;
