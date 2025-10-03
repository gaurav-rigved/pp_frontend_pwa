import { useProfile } from '@/modules/partner/features/profile/hooks/useProfile';
import { ReactNode } from 'react';
import MutualFundInactivePage from '@/modules/partner/features/mutualFunds/pages/inactive';

interface MutualFundGuardProps {
  children: ReactNode;
}

/**
 * Guard component that checks if mutual funds are activated
 * If not activated, shows the inactive page with alert
 */
export default function MutualFundGuard({ children }: MutualFundGuardProps) {
  const { data: profileData, isLoading } = useProfile();

  // Show loading state while checking activation status
  if (isLoading) {
    return (
      <div className='flex items-center justify-center min-h-screen'>
        <div className='text-center'>
          <div className='w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4'></div>
          <p className='text-sm text-gray-600'>Checking activation status...</p>
        </div>
      </div>
    );
  }

  // Check if mutual funds are activated
  const isMfActivated = profileData?.partner?.profile?.products?.mutualFund?.status === 'ACTIVE';

  // If not activated, show the inactive page
  if (!isMfActivated) {
    return <MutualFundInactivePage />;
  }

  // If activated, render the protected content
  return <>{children}</>;
}
