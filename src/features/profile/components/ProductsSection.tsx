import { Badge } from '@/components/ui/badge';
import { SectionShell } from './SectionShell';
import { DetailRow } from './DetailRow';
import { Partner } from '../types/profile';
import { formatDate } from '../utils/formatters';

interface ProductsSectionProps {
  partner?: Partner;
  isLoading?: boolean;
}

export function ProductsSection({ partner, isLoading }: ProductsSectionProps) {
  if (isLoading) {
    return (
      <SectionShell title='Products' defaultOpen={false}>
        <div className='space-y-4'>
          <div className='h-4 bg-gray-200 rounded animate-pulse' />
          <div className='h-4 bg-gray-200 rounded animate-pulse' />
        </div>
      </SectionShell>
    );
  }

  if (!partner?.profile?.products) {
    return (
      <SectionShell title='Products' defaultOpen={false}>
        <p className='text-sm text-slate-600'>No products linked yet.</p>
      </SectionShell>
    );
  }

  const { products } = partner.profile;
  const mfActivatedDate = products.mutualFund.activatedAt
    ? formatDate(products.mutualFund.activatedAt)
    : 'Not activated';

  return (
    <SectionShell title='Products' defaultOpen={false}>
      <div className='space-y-4'>
        {/* Mutual Fund Product */}
        <div className='p-4 border border-gray-200 rounded-lg'>
          <div className='flex items-center justify-between mb-3'>
            <h4 className='font-medium text-slate-900'>Mutual Fund</h4>
            <Badge
              className={
                products.mutualFund.status === 'ACTIVE'
                  ? 'border border-green-200 bg-green-50 text-green-700'
                  : 'border border-gray-200 bg-gray-50 text-gray-700'
              }
            >
              {products.mutualFund.status}
            </Badge>
          </div>

          {products.mutualFund.status === 'ACTIVE' && (
            <div className='grid grid-cols-2 gap-4'>
              <DetailRow
                label='Revenue Sharing:'
                value={`${products.mutualFund.revenueSharing}%`}
              />
              <DetailRow label='Activated at:' value={mfActivatedDate} />
            </div>
          )}
        </div>

        {/* Education Loan Product */}
        <div className='p-4 border border-gray-200 rounded-lg'>
          <div className='flex items-center justify-between mb-3'>
            <h4 className='font-medium text-slate-900'>Education Loan</h4>
            <Badge
              className={
                products.educationLoan.status === 'ACTIVE'
                  ? 'border border-green-200 bg-green-50 text-green-700'
                  : 'border border-gray-200 bg-gray-50 text-gray-700'
              }
            >
              {products.educationLoan.status}
            </Badge>
          </div>

          {products.educationLoan.status === 'INACTIVE' && (
            <p className='text-sm text-slate-600'>
              Contact your RM to activate education loan services.
            </p>
          )}
        </div>
      </div>
    </SectionShell>
  );
}
