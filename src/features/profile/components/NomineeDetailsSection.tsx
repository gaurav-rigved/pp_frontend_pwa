import { Badge } from '@/components/ui/badge';
import { AddNomineeDialog } from './AddNomineeDialog';
import { SectionShell } from './SectionShell';
import { DetailRow } from './DetailRow';
import { Partner } from '../types/profile';
import { formatDate } from '../utils/formatters';

interface NomineeDetailsSectionProps {
  partner?: Partner;
  isLoading?: boolean;
}

export function NomineeDetailsSection({ partner, isLoading }: NomineeDetailsSectionProps) {
  if (isLoading) {
    return (
      <SectionShell
        title='Nominee details'
        defaultOpen={false}
        status={<div className='h-6 w-16 bg-gray-200 rounded animate-pulse' />}
      >
        <div className='space-y-4'>
          <div className='h-4 bg-gray-200 rounded animate-pulse' />
          <div className='h-4 bg-gray-200 rounded animate-pulse' />
        </div>
      </SectionShell>
    );
  }

  const nominees = partner?.profile?.nominees || [];
  const hasNominees = nominees.length > 0;

  if (!hasNominees) {
    return (
      <SectionShell
        title='Nominee details'
        defaultOpen={false}
        status={
          <Badge className='border border-orange-200 bg-orange-50 text-orange-700'>Pending</Badge>
        }
        action={<AddNomineeDialog />}
      >
        <p className='text-sm text-slate-600'>No nominee details added yet.</p>
      </SectionShell>
    );
  }

  return (
    <SectionShell
      title='Nominee details'
      defaultOpen={false}
      status={
        <Badge className='border border-green-200 bg-green-50 text-green-700'>Complete</Badge>
      }
      action={<AddNomineeDialog />}
    >
      <div className='space-y-4'>
        {nominees.map((nominee, index) => (
          <div key={nominee.id} className='p-4 border border-gray-200 rounded-lg'>
            <div className='flex items-center justify-between mb-3'>
              <h4 className='font-medium text-slate-900'>Nominee {index + 1}</h4>
              <Badge className='border border-blue-200 bg-blue-50 text-blue-700'>
                {nominee.allocationPercentage}%
              </Badge>
            </div>

            <div className='grid grid-cols-2 gap-4'>
              <DetailRow label='Name:' value={nominee.name} />
              <DetailRow label='Relationship:' value={nominee.relationship} />
              <DetailRow label='Date of Birth:' value={formatDate(nominee.dateOfBirth)} />
              <DetailRow label='Minor:' value={nominee.isMinor ? 'Yes' : 'No'} />
            </div>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
