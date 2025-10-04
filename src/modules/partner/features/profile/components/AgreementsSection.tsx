import { Button } from '@/components/ui/button';
import { CloudDownload } from 'lucide-react';
import { SectionShell } from './SectionShell';
import { Partner, AgreementDetails } from '../types/profile';

interface AgreementsSectionProps {
  partner?: Partner;
  isLoading?: boolean;
}

export function AgreementsSection({ partner, isLoading }: AgreementsSectionProps) {
  if (isLoading) {
    return (
      <SectionShell title='Agreements' defaultOpen={false}>
        <div className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
          {[1, 2, 3, 4].map(i => (
            <div key={i} className='h-12 bg-gray-200 rounded animate-pulse' />
          ))}
        </div>
      </SectionShell>
    );
  }

  if (!partner?.profile?.agreements) {
    return (
      <SectionShell title='Agreements' defaultOpen={false}>
        <div className='text-center py-4'>
          <p className='text-[var(--ef-muted)]'>Agreement details not available</p>
        </div>
      </SectionShell>
    );
  }

  const { agreements } = partner.profile;

  const agreementItems = [
    {
      id: 1,
      label: 'Mutual funds agreement',
      agreement: agreements.mutualFund,
      downloadable: !!agreements.mutualFund.signedAt,
    },
    {
      id: 2,
      label: 'Education loans agreement',
      agreement: agreements.educationLoan,
      downloadable: !!agreements.educationLoan.signedAt,
    },
    {
      id: 3,
      label: 'Platform agreement',
      agreement: agreements.platformAgreement,
      downloadable: !!agreements.platformAgreement.signedAt,
    },
    {
      id: 4,
      label: 'T&C and Privacy policy',
      agreement: agreements.termsConditions,
      downloadable: false,
    },
    {
      id: 5,
      label: 'Disclaimer',
      agreement: agreements.disclaimer,
      downloadable: false,
    },
  ];

  return (
    <SectionShell title='Agreements' defaultOpen={false}>
      <div className='grid grid-cols-2 gap-6'>
        {agreementItems.map(item => (
          <AgreementRow
            key={item.id}
            index={item.id}
            label={item.label}
            agreement={item.agreement}
            downloadable={item.downloadable}
          />
        ))}
      </div>
    </SectionShell>
  );
}

function AgreementRow({
  index,
  label,
  agreement,
  downloadable,
}: {
  index: number;
  label: string;
  agreement: AgreementDetails;
  downloadable?: boolean;
}) {
  const isSigned = !!(agreement.signedAt || agreement.acceptedAt);

  return (
    <div className='flex items-center gap-3 text-sm'>
      <span className='flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 text-blue-600 text-xs font-medium'>
        {index}
      </span>
      <span className='text-blue-600 flex-1'>{label}</span>
      {downloadable && isSigned && (
        <Button
          variant='ghost'
          size='sm'
          className='h-6 w-6 p-0 text-blue-600 hover:text-blue-700 hover:bg-blue-50'
          onClick={() => {
            // Handle download logic here
            console.log(`Download ${label}`);
          }}
        >
          <CloudDownload className='h-4 w-4' />
        </Button>
      )}
    </div>
  );
}
