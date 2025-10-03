import { getBasicProfileDetails } from '@/utils/profileStorage';
import { FeatureCard } from '@/components/ui/FeatureCard';
import WalletIcon from '@/assets/Wallet.png';

interface MainContentProps {
  onLearnMore: () => void;
  onActivate: () => void;
}

export default function MainContent({ onLearnMore, onActivate }: MainContentProps) {
  const profileDetails = getBasicProfileDetails();
  const firstName = profileDetails?.firstName || 'Partner';

  return (
    <FeatureCard
      title='Mutual funds'
      desc={`Ready to boost your income, ${firstName}? Activate mutual funds on EduFund and start earning high commissions.`}
      icon={<img src={WalletIcon} alt='Wallet' className='size-8' />}
      onLearnMore={onLearnMore}
      onActivate={onActivate}
      canActivate={true}
    />
  );
}
