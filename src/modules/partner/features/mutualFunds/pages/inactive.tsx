import AlertBanner from '@/modules/partner/features/mutualFunds/components/inactive/AlertBanner';
import MainContent from '@/modules/partner/features/mutualFunds/components/inactive/MainContent';
import { useNavigate } from 'react-router-dom';

export default function MutualFundInactivePage() {
  const navigate = useNavigate();

  const handleLearnMore = () => {
    // Navigate to mutual funds landing page
    navigate('/mutual-fund/learn');
  };

  const handleActivate = () => {
    // Navigate to activation flow
    navigate('/mutual-fund/activate');
  };

  return (
    <div className='min-h-screen bg-[var(--ef-bg)]'>
      {/* Alert Banner */}
      <AlertBanner />

      {/* Main Content */}
      <div className='mx-auto max-w-screen-2xl px-4 sm:px-6 py-8 pt-0'>
        <MainContent onLearnMore={handleLearnMore} onActivate={handleActivate} />
      </div>
    </div>
  );
}
