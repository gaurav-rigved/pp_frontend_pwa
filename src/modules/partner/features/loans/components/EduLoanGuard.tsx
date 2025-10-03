import { ReactNode } from 'react';
import { useProfile } from '@/modules/partner/features/profile/hooks/useProfile';
import EduLoanInactivePage from '@/modules/partner/features/loans/pages/inactive';

interface EduLoanGuardProps {
  children: ReactNode;
}

export default function EduLoanGuard({ children }: EduLoanGuardProps) {
  const { data: profile, isLoading } = useProfile();

  // Show loading state while fetching profile
  if (isLoading) {
    return (
      <div className='min-h-screen bg-[var(--ef-bg)] flex items-center justify-center'>
        <div className='animate-spin rounded-full h-32 w-32 border-b-2 border-[var(--ef-primary)]'></div>
      </div>
    );
  }

  // Check if education loan is activated
  const isEduLoanActive = profile?.partner?.profile?.products?.educationLoan?.status === 'ACTIVE';

  // If not activated, show the inactive page
  if (!isEduLoanActive) {
    return <EduLoanInactivePage />;
  }

  // If activated, render the protected content
  return <>{children}</>;
}
