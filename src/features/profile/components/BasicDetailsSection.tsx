import { SectionShell } from './SectionShell';
import { DetailRow } from './DetailRow';
import { EditPersonalDetailsDialog } from './EditPersonalDetailsDialog';
import { AddGstDialog } from './AddGstDialog';
import { Partner } from '../types/profile';
import { formatDate, formatAddress } from '../utils/formatters';

interface BasicDetailsSectionProps {
  partner?: Partner;
  isLoading?: boolean;
}

export function BasicDetailsSection({ partner, isLoading }: BasicDetailsSectionProps) {
  if (isLoading) {
    return (
      <SectionShell title='Basic details' defaultOpen>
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
      <SectionShell title='Basic details' defaultOpen>
        <div className='text-center py-4'>
          <p className='text-[var(--ef-muted)]'>Basic details not available</p>
        </div>
      </SectionShell>
    );
  }

  const { basicDetails } = partner.profile;
  const formattedAddress = formatAddress(basicDetails.address);
  const formattedDob = basicDetails.dob ? formatDate(basicDetails.dob) : 'Not provided';

  return (
    <SectionShell
      title='Basic details'
      defaultOpen
      action={
        <div className='flex gap-2'>
          <EditPersonalDetailsDialog partner={partner} />
          <AddGstDialog partner={partner} />
        </div>
      }
    >
      <div className='grid grid-cols-2 gap-4 sm:grid-cols-2 sm:gap-6'>
        <div className='space-y-3 text-sm'>
          <DetailRow label='Mobile number:' value={basicDetails.mobile} />
          <DetailRow label='Gender:' value={basicDetails.gender || 'Not provided'} />
        </div>
        <div className='space-y-3 text-sm'>
          <DetailRow label='Email ID:' value={basicDetails.email} />
          <DetailRow label='DOB:' value={formattedDob} />
        </div>
        <div className='space-y-3 text-sm'>
          <DetailRow label='Address:' value={formattedAddress || 'Not provided'} />
        </div>
        <div className='space-y-3 text-sm'>
          <DetailRow label='Pincode:' value={basicDetails.address.pinCode || 'Not provided'} />
        </div>
        <div className='space-y-3 text-sm'>
          <DetailRow label='GSTIN:' value={basicDetails.gstin || 'Not provided'} />
        </div>
        <div className='space-y-3 text-sm'>
          <DetailRow label='Business name:' value={basicDetails.businessName || 'Not provided'} />
        </div>
      </div>
    </SectionShell>
  );
}
