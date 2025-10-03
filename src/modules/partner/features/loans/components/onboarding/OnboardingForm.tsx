import { OnboardingLayout } from './index';

interface OnboardingFormProps {
  onComplete: () => void;
}

export default function OnboardingForm({ onComplete }: OnboardingFormProps) {
  return <OnboardingLayout onComplete={onComplete} />;
}
