import AlertBanner from '@/modules/partner/features/mutualFunds/components/inactive/AlertBanner';
import MainContent from '@/modules/partner/features/mutualFunds/components/inactive/MainContent';
import WalletIcon from '@/assets/Wallet.png';
import { useNavigate } from 'react-router-dom';

export default function MutualFundInactivePage() {
  const navigate = useNavigate();

  const handleLearnMore = () => {
    // Navigate to learning materials or documentation
    console.log('Learn more clicked');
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
      <div className='mx-auto max-w-screen-2xl px-4 sm:px-6'>
        <div className='flex flex-col lg:flex-row items-center justify-between gap-8 py-8'>
          {/* Left Content */}
          <MainContent onLearnMore={handleLearnMore} onActivate={handleActivate} />

          {/* Right Illustration */}
          <div className='flex-shrink-0'>
            <div className='relative'>
              <div className='w-64 h-64 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-full flex items-center justify-center'>
                <img src={WalletIcon} alt='Mutual Funds' className='w-32 h-32 object-contain' />
              </div>
              {/* Decorative elements */}
              <div className='absolute -top-4 -right-4 w-8 h-8 bg-blue-200 rounded-full opacity-60'></div>
              <div className='absolute -bottom-4 -left-4 w-6 h-6 bg-indigo-200 rounded-full opacity-60'></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
