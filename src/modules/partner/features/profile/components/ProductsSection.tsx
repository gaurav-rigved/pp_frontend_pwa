import { Badge } from '@/components/ui/badge';
import { SectionShell } from './SectionShell';
import { DetailRow } from './DetailRow';
import { Partner } from '../types/profile';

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

  return (
    <SectionShell title='Products' defaultOpen={false}>
      <div className='grid grid-cols-2 gap-6'>
        {/* Left column - Education Loans */}
        <div className='space-y-3 text-sm'>
          <h4 className='font-medium text-slate-900'>Loans</h4>
          <div className='flex items-center gap-2'>
            <span className='text-slate-600'>Status:</span>
            <Badge
              className={
                products.educationLoan.status === 'ACTIVE'
                  ? 'border border-green-200 bg-green-50 text-green-700'
                  : 'border border-red-200 bg-red-50 text-red-700'
              }
            >
              {products.educationLoan.status === 'ACTIVE' ? 'Active' : 'Inactive'}
            </Badge>
          </div>
          {products.educationLoan.status === 'ACTIVE' && products.educationLoan.revenueSharing && (
            <DetailRow
              label='Revenue sharing:'
              value={`${products.educationLoan.revenueSharing}%`}
            />
          )}
        </div>

        {/* Right column - Mutual Fund */}
        <div className='space-y-3 text-sm'>
          <h4 className='font-medium text-slate-900'>Mutual fund</h4>
          <div className='flex items-center gap-2'>
            <span className='text-slate-600'>Status:</span>
            <Badge
              className={
                products.mutualFund.status === 'ACTIVE'
                  ? 'border border-green-200 bg-green-50 text-green-700'
                  : 'border border-red-200 bg-red-50 text-red-700'
              }
            >
              {products.mutualFund.status === 'ACTIVE' ? 'Active' : 'Inactive'}
            </Badge>
          </div>
          {products.mutualFund.status === 'ACTIVE' && (
            <DetailRow label='Revenue sharing:' value={`${products.mutualFund.revenueSharing}%`} />
          )}
        </div>
      </div>
    </SectionShell>
  );
}
