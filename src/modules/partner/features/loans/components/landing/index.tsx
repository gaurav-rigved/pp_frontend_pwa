import { useState } from 'react';
import DefaultScreen from '../inactive/DefaultScreen';
import FullLanding from './FullLanding';
import OnboardingForm from '../onboarding/OnboardingForm';
import EduLoanDashboard from '../dashboard/EduLoanDashboard';

type ScreenType = 'default' | 'landing' | 'onboarding' | 'dashboard';

export default function LandingIndex() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('default');

  const handleLearnMore = () => {
    setCurrentScreen('landing');
  };

  const handleActivate = () => {
    setCurrentScreen('onboarding');
  };

  const handleOnboardingComplete = () => {
    setCurrentScreen('dashboard');
  };

  const handleBackToDefault = () => {
    setCurrentScreen('default');
  };

  switch (currentScreen) {
    case 'landing':
      return <FullLanding />;
    case 'onboarding':
      return <OnboardingForm onComplete={handleOnboardingComplete} />;
    case 'dashboard':
      return <EduLoanDashboard onBack={handleBackToDefault} />;
    default:
      return <DefaultScreen onLearnMore={handleLearnMore} onActivate={handleActivate} />;
  }
}
