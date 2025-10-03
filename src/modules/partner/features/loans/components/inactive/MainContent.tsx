import { FeatureCard } from '@/components/ui/FeatureCard';
import EducationIcon from '@/assets/images/landing/Layer 2.png';

interface MainContentProps {
  onLearnMore: () => void;
  onActivate: () => void;
}

export default function MainContent({ onLearnMore, onActivate }: MainContentProps) {
  return (
    <FeatureCard
      title='Education loan'
      desc='Start distributing education loans through EduFund. Help your clients fulfill their dreams and activate a new revenue stream.'
      icon={<img src={EducationIcon} alt='Education' className='size-8' />}
      onLearnMore={onLearnMore}
      onActivate={onActivate}
      canActivate={true}
    />
  );
}
