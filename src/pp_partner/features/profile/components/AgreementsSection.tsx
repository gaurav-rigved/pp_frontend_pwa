import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Download, CheckCircle, XCircle } from 'lucide-react';
import { SectionShell } from './SectionShell';
import { Partner, AgreementDetails } from '../types/profile';
import { formatDate } from '../utils/formatters';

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
      label: 'Mutual Fund Agreement',
      agreement: agreements.mutualFund,
      downloadable: !!agreements.mutualFund.signedAt,
    },
    {
      id: 2,
      label: 'Education Loans Agreement',
      agreement: agreements.educationLoan,
      downloadable: !!agreements.educationLoan.signedAt,
    },
    {
      id: 3,
      label: 'Platform Agreement',
      agreement: agreements.platformAgreement,
      downloadable: !!agreements.platformAgreement.signedAt,
    },
    {
      id: 4,
      label: 'Terms & Conditions',
      agreement: agreements.termsConditions,
      downloadable: false,
    },
    {
      id: 5,
      label: 'Privacy Policy',
      agreement: agreements.privacyPolicy,
      downloadable: false,
    },
    {
      id: 6,
      label: 'Disclaimer',
      agreement: agreements.disclaimer,
      downloadable: false,
    },
  ];

  return (
    <SectionShell title='Agreements' defaultOpen={false}>
      <div className='grid grid-cols-1 gap-3'>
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
  const signedDate = agreement.signedAt || agreement.acceptedAt;
  const formattedDate = signedDate ? formatDate(signedDate) : null;

  return (
    <div className='flex items-center justify-between px-3 py-3 border border-gray-200 rounded-lg'>
      <div className='flex items-center gap-3'>
        <span className='inline-flex size-6 items-center justify-center rounded-full bg-[var(--ef-card)] text-[12px] font-medium text-[var(--ef-secondary)]'>
          {index}
        </span>
        <div className='flex-1'>
          <div className='flex items-center gap-2'>
            <span className='text-sm font-medium'>{label}</span>
            {isSigned ? (
              <CheckCircle className='size-4 text-green-600' />
            ) : (
              <XCircle className='size-4 text-red-600' />
            )}
          </div>
          {formattedDate && (
            <div className='flex items-center gap-2 mt-1'>
              <Badge className='border border-green-200 bg-green-50 text-green-700 text-xs'>
                Signed on {formattedDate}
              </Badge>
              {agreement.version && (
                <span className='text-xs text-gray-500'>v{agreement.version}</span>
              )}
            </div>
          )}
        </div>
      </div>
      {downloadable && isSigned ? (
        <Button
          variant='outline'
          size='icon'
          className='size-8 rounded-md border-slate-200 text-[var(--ef-secondary)]'
          onClick={() => {
            // Handle download logic here
            console.log(`Download ${label}`);
          }}
        >
          <Download className='size-4' />
        </Button>
      ) : null}
    </div>
  );
}
