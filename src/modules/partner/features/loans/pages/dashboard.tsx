import { useProfile } from '@/modules/partner/features/profile/hooks/useProfile';
import LandingIndex from '../components/landing';
import EduLoanDashboard from '../components/dashboard/EduLoanDashboard';

export default function EduLoanLanding() {
  const { data: profileData, isLoading } = useProfile();

  // Show loading state while checking activation status
  if (isLoading) {
    return (
      <div className='flex items-center justify-center min-h-screen'>
        <div className='text-center'>
          <div className='w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4'></div>
          <p className='text-sm text-gray-600'>Loading...</p>
        </div>
      </div>
    );
  }

  // Check if education loan is activated
  const isEduLoanActive =
    profileData?.partner?.profile?.products?.educationLoan?.status === 'ACTIVE';

  // If activated, show the actual dashboard
  if (isEduLoanActive) {
    return <EduLoanDashboard onBack={() => {}} />;
  }

  // If not activated, show the landing flow
  return <LandingIndex />;
}
