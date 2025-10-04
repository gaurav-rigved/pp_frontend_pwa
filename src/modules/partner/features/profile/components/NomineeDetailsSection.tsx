// import { AddNomineeDialog } from './AddNomineeDialog';
import { SectionShell } from './SectionShell';
import { DetailRow } from './DetailRow';
import { Partner } from '../types/profile';
import { formatDate, safeDisplayValue } from '../utils/formatters';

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

  // Check if nominees exist in the partner profile
  const nominees = partner?.profile?.nominees;

  // Debug logging to see what data we're receiving
  console.log('🎯 NomineeDetailsSection - Partner data:', partner);
  console.log('🎯 NomineeDetailsSection - Nominees data:', nominees);

  if (!nominees || nominees.length === 0) {
    return (
      <SectionShell
        title='Nominee details'
        defaultOpen={false}
        // status={
        //   <Badge className='border border-orange-200 bg-orange-50 text-orange-700'>Pending</Badge>
        // }
        // action={<AddNomineeDialog />}
      >
        <p className='text-sm text-slate-600'>No nominee details added yet.</p>
      </SectionShell>
    );
  }

  const isComplete = nominees.reduce((sum, n) => sum + (n.allocationPercentage || 0), 0) === 100;

  return (
    <SectionShell
      title='Nominee details'
      defaultOpen={false}
      // status={
      //   <Badge
      //     className={
      //       isComplete
      //         ? 'border border-green-200 bg-green-50 text-green-700'
      //         : 'border border-orange-200 bg-orange-50 text-orange-700'
      //     }
      //   >
      //     {isComplete ? 'Complete' : 'Incomplete'}
      //   </Badge>
      // }
      // action={<AddNomineeDialog />}
    >
      <div className='space-y-6'>
        {/* Display all nominees */}
        {nominees.map((nominee, index) => (
          <div key={nominee._id || nominee.id || index} className='space-y-4'>
            {nominees.length > 1 && (
              <h4 className='font-medium text-slate-900 text-sm border-b border-gray-200 pb-2'>
                Nominee {index + 1}
              </h4>
            )}

            <div className='grid grid-cols-1 gap-4 sm:gap-6'>
              {/* First row: Nominee name and Date of birth */}
              <div className='grid grid-cols-2 gap-4 sm:gap-6'>
                <DetailRow label='Nominee name:' value={safeDisplayValue(nominee.name)} />
                <DetailRow
                  label='Date of birth:'
                  value={nominee.dateOfBirth ? formatDate(nominee.dateOfBirth) : '-'}
                />
              </div>

              {/* Second row: Relationship and Allocation */}
              <div className='grid grid-cols-2 gap-4 sm:gap-6'>
                <DetailRow
                  label='Relationship:'
                  value={
                    nominee.relationship
                      ? nominee.relationship.toLowerCase().replace('_', ' ')
                      : 'Not provided'
                  }
                />
                {/* <DetailRow 
                  label='Allocation:' 
                  value={nominee.allocationPercentage ? `${nominee.allocationPercentage}%` : 'Not provided'} 
                /> */}
              </div>
            </div>

            {/* Add separator between nominees if there are multiple */}
            {index < nominees.length - 1 && <div className='border-t border-gray-200 pt-4' />}
          </div>
        ))}

        {/* Total allocation summary */}
        {nominees.length > 1 && (
          <div className='mt-6 pt-4 border-t border-gray-200'>
            <div className='bg-slate-50 p-4 rounded-lg'>
              <div className='flex justify-between items-center'>
                <span className='text-sm font-medium text-slate-700'>Total Allocation</span>
                <span
                  className={`text-sm font-medium ${isComplete ? 'text-green-600' : 'text-orange-600'}`}
                >
                  {nominees.reduce((sum, n) => sum + (n.allocationPercentage || 0), 0)}%
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </SectionShell>
  );
}
