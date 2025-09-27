import { useState } from 'react';
import DefaultScreen from './DefaultScreen';
import FullLanding from './FullLanding';
import OnboardingForm from './OnboardingForm';
import MutualFundDashboard from './MutualFundDashboard';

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
      return <FullLanding onBack={handleBackToDefault} />;
    case 'onboarding':
      return <OnboardingForm onComplete={handleOnboardingComplete} />;
    case 'dashboard':
      return <MutualFundDashboard onBack={handleBackToDefault} />;
    default:
      return <DefaultScreen onLearnMore={handleLearnMore} onActivate={handleActivate} />;
  }
}
