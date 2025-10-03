import AlertBanner from '@/modules/partner/features/loans/components/inactive/AlertBanner';
import MainContent from '@/modules/partner/features/loans/components/inactive/MainContent';
import { useNavigate } from 'react-router-dom';

export default function EduLoanInactivePage() {
  const navigate = useNavigate();

  const handleLearnMore = () => {
    // Navigate to education loans landing page
    navigate('/edu-loan/learn');
  };

  const handleActivate = () => {
    // Navigate to activation flow
    navigate('/edu-loan/activate');
  };

  return (
    <div className='min-h-screen bg-[var(--ef-bg)]'>
      {/* Alert Banner */}
      <AlertBanner />

      {/* Main Content */}
      <div className='mx-auto max-w-screen-2xl pt-0 px-4 sm:px-6 py-8'>
        <MainContent onLearnMore={handleLearnMore} onActivate={handleActivate} />
      </div>
    </div>
  );
}
