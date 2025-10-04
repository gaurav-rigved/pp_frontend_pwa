import { SectionShell } from './SectionShell';
import { DetailRow } from './DetailRow';
import { AddGstDialog } from './AddGstDialog';
import { Partner } from '../types/profile';
import { formatDate, formatAddress, safeDisplayValue } from '../utils/formatters';

interface BasicDetailsSectionProps {
  partner?: Partner;
  isLoading?: boolean;
}

export function BasicDetailsSection({ partner, isLoading }: BasicDetailsSectionProps) {
  if (isLoading) {
    return (
      <SectionShell title='Basic details' defaultOpen={false}>
        <div className='grid grid-cols-2 gap-4 sm:grid-cols-2 sm:gap-6'>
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
      <SectionShell title='Basic details' defaultOpen={false}>
        <div className='text-center py-4'>
          <p className='text-[var(--ef-muted)]'>Basic details not available</p>
        </div>
      </SectionShell>
    );
  }

  const { basicDetails } = partner.profile;
  const { personalDetails } = partner;
  const formattedAddress = formatAddress(basicDetails.address);
  const formattedDob = basicDetails.dob ? formatDate(basicDetails.dob) : '-';

  return (
    <SectionShell title='Basic details' defaultOpen={false}>
      <div className='grid grid-cols-2 gap-4 sm:grid-cols-2 sm:gap-6'>
        <div className='space-y-3 text-sm'>
          <DetailRow
            label='Mobile number:'
            value={safeDisplayValue(personalDetails?.mobile || basicDetails.mobile)}
          />
          <DetailRow label='Gender:' value={safeDisplayValue(basicDetails.gender)} />
        </div>
        <div className='space-y-3 text-sm'>
          <DetailRow
            label='Email ID:'
            value={safeDisplayValue(personalDetails?.email || basicDetails.email)}
          />
          <DetailRow label='DOB:' value={formattedDob} />
        </div>
        <div className='space-y-3 text-sm'>
          <DetailRow label='Address:' value={formattedAddress || '-'} />
        </div>
        <div className='space-y-3 text-sm'>
          <DetailRow label='Pincode:' value={safeDisplayValue(basicDetails.address?.pinCode)} />
        </div>
        <div className='space-y-3 text-sm'>
          <DetailRow label='GSTIN:' value={basicDetails.gstin || 'Not provided'} />
          <div className='mt-2'>
            <AddGstDialog partner={partner} />
          </div>
        </div>
        {/* <div className='space-y-3 text-sm'>
          <DetailRow label='Business name:' value={basicDetails.businessName || 'Not provided'} />
        </div> */}
      </div>
    </SectionShell>
  );
}
