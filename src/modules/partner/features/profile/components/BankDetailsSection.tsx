import { Badge } from '@/components/ui/badge';
// import { AddBankDialog } from './AddBankDialog';
import { SectionShell } from './SectionShell';
import { DetailRow } from './DetailRow';
import { Partner } from '../types/profile';
import { safeDisplayValue } from '../utils/formatters';
// import { formatDate } from '../utils/formatters';

interface BankDetailsSectionProps {
  partner?: Partner;
  isLoading?: boolean;
}

export function BankDetailsSection({ partner, isLoading }: BankDetailsSectionProps) {
  if (isLoading) {
    return (
      <SectionShell
        title='Bank details'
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

  if (!partner?.profile?.bankDetails) {
    return (
      <SectionShell
        title='Bank details'
        defaultOpen={false}
        // status={
        //   <Badge className='border border-orange-200 bg-orange-50 text-orange-700'>Pending</Badge>
        // }
        // action={<AddBankDialog />}
      >
        <p className='text-sm text-slate-600'>No bank details added yet.</p>
      </SectionShell>
    );
  }

  const { bankDetails } = partner.profile;
  const isVerified = bankDetails.status === 'VERIFIED';
  // const verifiedDate = bankDetails.verifiedAt ? formatDate(bankDetails.verifiedAt) : 'Not verified';

  return (
    <SectionShell
      title='Bank details'
      defaultOpen={false}
      // status={
      //   <Badge
      //     className={
      //       isVerified
      //         ? 'border border-green-200 bg-green-50 text-green-700'
      //         : 'border border-orange-200 bg-orange-50 text-orange-700'
      //     }
      //   >
      //     {bankDetails.status}
      //   </Badge>
      // }
      // action={<AddBankDialog />}
    >
      <div className='grid grid-cols-1 gap-4 sm:gap-6'>
        {/* First row: Bank name and Status */}
        <div className='grid grid-cols-2 gap-4 sm:gap-6'>
          <DetailRow label='Bank name:' value={safeDisplayValue(bankDetails.bankName)} />
          <div className='space-y-1 text-sm'>
            <dt className='text-slate-600'>Status:</dt>
            <dd className='text-slate-900'>
              <Badge
                className={
                  isVerified
                    ? 'border border-green-200 bg-green-50 text-green-700'
                    : 'border border-orange-200 bg-orange-50 text-orange-700'
                }
              >
                {safeDisplayValue(bankDetails.status)}
              </Badge>
            </dd>
          </div>
        </div>

        {/* Second row: Account number and IFSC code */}
        <div className='grid grid-cols-2 gap-4 sm:gap-6'>
          <DetailRow label='Account number:' value={safeDisplayValue(bankDetails.accountNumber)} />
          <DetailRow label='IFSC code:' value={safeDisplayValue(bankDetails.ifscCode)} />
        </div>
      </div>
    </SectionShell>
  );
}
