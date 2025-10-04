import { SectionShell } from './SectionShell';
import { DetailRow } from './DetailRow';
import { Partner } from '../types/profile';
import { formatDate } from '../utils/formatters';

interface ArnDetailsSectionProps {
  partner?: Partner;
  isLoading?: boolean;
}

export function ArnDetailsSection({ partner, isLoading }: ArnDetailsSectionProps) {
  if (isLoading) {
    return (
      <SectionShell title='ARN details' defaultOpen={false}>
        <div className='grid grid-cols-2 gap-4 sm:gap-6'>
          <div className='space-y-3 text-sm'>
            <div className='h-4 bg-gray-200 rounded animate-pulse' />
            <div className='h-4 bg-gray-200 rounded animate-pulse' />
          </div>
          <div className='space-y-3 text-sm'>
            <div className='h-4 bg-gray-200 rounded animate-pulse' />
          </div>
        </div>
      </SectionShell>
    );
  }

  if (!partner?.profile?.arnDetails) {
    return (
      <SectionShell title='ARN details' defaultOpen={false}>
        <div className='text-center py-4'>
          <p className='text-[var(--ef-muted)]'>ARN details not available</p>
        </div>
      </SectionShell>
    );
  }

  const { arnDetails } = partner.profile;
  const issueDate = arnDetails.issueDate ? formatDate(arnDetails.issueDate) : 'Not provided';
  const expiryDate = arnDetails.expiryDate ? formatDate(arnDetails.expiryDate) : 'Not provided';

  return (
    <SectionShell title='ARN details' defaultOpen={false}>
      <div className='grid grid-cols-2 gap-4 sm:gap-6'>
        <div className='space-y-3 text-sm'>
          <DetailRow label='ARN number:' value={arnDetails.arnNumber || 'Not provided'} />
          <DetailRow label='Expiry date:' value={expiryDate} />
        </div>
        <div className='space-y-3 text-sm'>
          <DetailRow label='Issue Date:' value={issueDate} />
          {/* <DetailRow label='ARN Holder Name:' value={arnDetails.arnHolderName || 'Not provided'} /> */}
        </div>
      </div>
    </SectionShell>
  );
}
