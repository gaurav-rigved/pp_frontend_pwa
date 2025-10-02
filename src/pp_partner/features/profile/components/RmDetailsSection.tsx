import { Button } from '@/components/ui/button';
import { SectionShell } from './SectionShell';
import { Partner } from '../types/profile';
import { formatDate } from '../utils/formatters';
import WhatsappIcon from '@/assets/images/profile/whatsapp_icon.png';

interface RmDetailsSectionProps {
  partner?: Partner;
  isLoading?: boolean;
}

export function RmDetailsSection({ partner, isLoading }: RmDetailsSectionProps) {
  if (isLoading) {
    return (
      <SectionShell title='RM details' defaultOpen={false}>
        <div className='grid grid-cols-1 gap-6 sm:grid-cols-2'>
          <div className='h-4 bg-gray-200 rounded animate-pulse' />
          <div className='h-4 bg-gray-200 rounded animate-pulse' />
          <div className='h-4 bg-gray-200 rounded animate-pulse' />
        </div>
      </SectionShell>
    );
  }

  if (!partner?.profile?.rmDetails) {
    return (
      <SectionShell title='RM details' defaultOpen={false}>
        <div className='text-center py-4'>
          <p className='text-[var(--ef-muted)]'>RM details not available</p>
        </div>
      </SectionShell>
    );
  }

  const { rmDetails } = partner.profile;
  const assignedDate = formatDate(rmDetails.assignedAt);

  const handleWhatsAppConnect = () => {
    const message = encodeURIComponent(
      `Hello ${rmDetails.name}, I'm ${partner.fullName} (Partner ID: ${partner.partnerId}). I need assistance with my EduFund partner account.`
    );
    const whatsappUrl = `https://wa.me/${rmDetails.mobile.replace(/\D/g, '')}?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <SectionShell title='RM details' defaultOpen={false}>
      <div className='grid grid-cols-1 gap-6 sm:grid-cols-2'>
        {/* Row 1: Name | Mobile */}
        <div className='text-sm'>
          <div className='block sm:grid sm:grid-cols-[144px,1fr] sm:gap-2'>
            <span className='block text-[12px] font-medium text-slate-500'>Name:</span>
            <span className='mt-1 block text-[13px] font-bold text-slate-700 leading-5 break-words sm:mt-0'>
              {rmDetails.name || 'Not provided'}
            </span>
          </div>
        </div>
        <div className='text-sm'>
          <div className='block sm:grid sm:grid-cols-[144px,1fr] sm:gap-2'>
            <span className='block text-[12px] font-medium text-slate-500'>Mobile number:</span>
            <span className='mt-1 block text-[13px] font-bold text-slate-700 leading-5 break-words sm:mt-0'>
              {rmDetails.mobile || 'Not provided'}
            </span>
          </div>
        </div>

        {/* Row 2: Email | Assigned Date */}
        <div className='text-sm'>
          <div className='block sm:grid sm:grid-cols-[144px,1fr] sm:gap-2'>
            <span className='block text-[12px] font-medium text-slate-500'>Email ID:</span>
            <span className='mt-1 block text-[13px] font-bold text-slate-700 leading-5 break-words sm:mt-0'>
              {rmDetails.email || 'Not provided'}
            </span>
          </div>
        </div>
        <div className='text-sm'>
          <div className='block sm:grid sm:grid-cols-[144px,1fr] sm:gap-2'>
            <span className='block text-[12px] font-medium text-slate-500'>Assigned at:</span>
            <span className='mt-1 block text-[13px] font-bold text-slate-700 leading-5 break-words sm:mt-0'>
              {assignedDate}
            </span>
          </div>
        </div>
      </div>
      {/* Below grid: Connect on WhatsApp */}
      <div className='mt-3 text-sm'>
        <Button
          size='sm'
          variant='outline'
          className='h-8 border-blue-500 text-blue-600 hover:bg-blue-50'
          onClick={handleWhatsAppConnect}
        >
          Connect on
          <span className='ml-2 inline-flex items-center justify-center rounded-full bg-white p-[2px] shadow-sm'>
            <img src={WhatsappIcon} alt='Whatsapp' className='size-5' />
          </span>
        </Button>
      </div>
    </SectionShell>
  );
}
