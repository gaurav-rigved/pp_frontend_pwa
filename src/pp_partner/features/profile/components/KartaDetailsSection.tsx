import { SectionShell } from './SectionShell';
import { DetailRow } from './DetailRow';
import { Partner } from '../types/profile';
import { formatAddress } from '../utils/formatters';

interface KartaDetailsSectionProps {
  partner?: Partner;
  isLoading?: boolean;
}

export function KartaDetailsSection({ partner, isLoading }: KartaDetailsSectionProps) {
  if (isLoading) {
    return (
      <SectionShell title='Karta details' defaultOpen={false}>
        <div className='grid grid-cols-2 gap-4 sm:gap-6'>
          <div className='space-y-3 text-sm'>
            <div className='h-4 bg-gray-200 rounded animate-pulse' />
            <div className='h-4 bg-gray-200 rounded animate-pulse' />
          </div>
          <div className='space-y-3 text-sm'>
            <div className='h-4 bg-gray-200 rounded animate-pulse' />
            <div className='h-4 bg-gray-200 rounded animate-pulse' />
          </div>
        </div>
      </SectionShell>
    );
  }

  if (!partner?.profile?.basicDetails) {
    return (
      <SectionShell title='Karta details' defaultOpen={false}>
        <div className='text-center py-4'>
          <p className='text-[var(--ef-muted)]'>Karta details not available</p>
        </div>
      </SectionShell>
    );
  }

  const { kartaDetails } = partner.profile.basicDetails;

  // Always show the section, but use kartaDetails data only
  const kartaName = kartaDetails?.name || 'Not provided';
  const kartaMobile = kartaDetails?.mobile || 'Not provided';
  const kartaEmail = kartaDetails?.email || 'Not provided';
  const kartaAddress = kartaDetails?.address ? formatAddress(kartaDetails.address) : 'Not provided';

  return (
    <SectionShell title='Karta details' defaultOpen={false}>
      <div className='grid grid-cols-2 gap-4 sm:grid-cols-2 sm:gap-6'>
        <div className='space-y-3 text-sm'>
          <DetailRow label='Name:' value={kartaName} />
          <DetailRow label='Email ID:' value={kartaEmail} />
        </div>
        <div className='space-y-3 text-sm'>
          <DetailRow label='Mobile number:' value={kartaMobile} />
        </div>
        <div className='space-y-3 text-sm sm:col-span-2'>
          <DetailRow label='Address:' value={kartaAddress} />
        </div>
      </div>
    </SectionShell>
  );
}
