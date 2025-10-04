import { SectionShell } from './SectionShell';
import { DetailRow } from './DetailRow';
import { Partner } from '../types/profile';
import { safeDisplayValue } from '../utils/formatters';

interface AuthorizedSignatorySectionProps {
  partner?: Partner;
  isLoading?: boolean;
}

export function AuthorizedSignatorySection({
  partner,
  isLoading,
}: AuthorizedSignatorySectionProps) {
  if (isLoading) {
    return (
      <SectionShell title='Authorised signatory details' defaultOpen={false}>
        <div className='grid grid-cols-1 gap-6 sm:grid-cols-2'>
          <div className='h-4 bg-gray-200 rounded animate-pulse' />
          <div className='h-4 bg-gray-200 rounded animate-pulse' />
          <div className='h-4 bg-gray-200 rounded animate-pulse sm:col-span-2' />
        </div>
      </SectionShell>
    );
  }

  // Check if authorized signatory details exist
  const hasAuthorizedSignatory =
    partner?.profile?.basicDetails?.authorizedSignatory &&
    Object.keys(partner.profile.basicDetails.authorizedSignatory).length > 0;

  if (!hasAuthorizedSignatory) {
    return (
      <SectionShell title='Authorised signatory details' defaultOpen={false}>
        <div className='text-center py-4'>
          <p className='text-[var(--ef-muted)]'>
            No authorized signatory details available. This section is typically used for business
            partnerships or corporate accounts.
          </p>
        </div>
      </SectionShell>
    );
  }

  // If authorized signatory exists, display the details
  const { authorizedSignatory } = partner.profile.basicDetails;

  return (
    <SectionShell title='Authorised signatory details' defaultOpen={false}>
      <div className='grid grid-cols-1 gap-6 sm:grid-cols-2'>
        <div className='space-y-3 text-sm'>
          <DetailRow label='Name:' value={safeDisplayValue(authorizedSignatory?.name)} />
        </div>
        <div className='space-y-3 text-sm'>
          <DetailRow label='Mobile number:' value={safeDisplayValue(authorizedSignatory?.mobile)} />
        </div>
        <div className='space-y-3 text-sm'>
          <DetailRow label='Email ID:' value={safeDisplayValue(authorizedSignatory?.email)} />
        </div>
      </div>
    </SectionShell>
  );
}
