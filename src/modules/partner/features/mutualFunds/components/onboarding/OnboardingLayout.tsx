import { useState } from 'react';
import { Stage1, Stage2, Stage3, Stage4 } from './index';
import type { OnboardingFormData } from '../../types/onboarding';

interface OnboardingLayoutProps {
  onComplete: () => void;
}

export default function OnboardingLayout({ onComplete }: OnboardingLayoutProps) {
  const [currentStage, setCurrentStage] = useState(1);
  const [formData, setFormData] = useState<OnboardingFormData>({
    // Stage 1 - Partner Details
    partnerType: 'corporate',
    panNumber: 'GOLCA0007P',
    euin: 'E|123456',
    mobileNumber: '+91 8765438766',
    arnNumber: 'ARN|235675',
    arnHolderName: 'Ashish Saraf',
    emailId: 'ashishsarf45@gmail.com',
    arnCertificate: null,
    authorizedName: 'Aniruddha Rokade',
    authorizedEmail: 'aniruddha789@gmail.com',
    authorizedMobile: '9934562345',

    // Stage 2 - Upload Details
    cinNumber: 'U74999MH2016PTC281519',
    corporatePan: null,

    // Stage 3 - Bank Verification
    bankAccountVerified: false,

    // Stage 4 - Agreement
    agreementAccepted: false,
  });

  const handleNext = () => {
    if (currentStage < 4) {
      setCurrentStage(currentStage + 1);
    } else {
      onComplete();
    }
  };

  const handlePrevious = () => {
    if (currentStage > 1) {
      setCurrentStage(currentStage - 1);
    }
  };

  const handleDataChange = (
    field: keyof OnboardingFormData,
    value: OnboardingFormData[keyof OnboardingFormData]
  ) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const renderCurrentStage = () => {
    switch (currentStage) {
      case 1:
        return <Stage1 data={formData} onDataChange={handleDataChange} onNext={handleNext} />;
      case 2:
        return (
          <Stage2
            data={formData}
            onDataChange={handleDataChange}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        );
      case 3:
        return <Stage3 onNext={handleNext} onPrevious={handlePrevious} />;
      case 4:
        return (
          <Stage4
            data={formData}
            onDataChange={handleDataChange}
            onNext={handleNext}
            onComplete={onComplete}
            onPrevious={handlePrevious}
          />
        );
      default:
        return <Stage1 data={formData} onDataChange={handleDataChange} onNext={handleNext} />;
    }
  };

  return (
    <main className='min-h-dvh bg-blue-50 text-slate-800'>
      <div className='mx-auto max-w-[1131px] px-6 py-8 md:px-8'>
        {/* Progress Header */}
        <div className='mb-6'>
          <div className='flex items-center justify-between mb-2'>
            <h1 className='text-2xl font-bold text-slate-900'>Product activation</h1>
          </div>
          <p className='text-slate-600 mb-4'>Complete your onboarding</p>

          {/* 4-Stage Progress Indicator with Gaps */}
          <div className='flex gap-4'>
            {/* Stage 1 - Active/Completed */}
            <div
              className='h-1 flex-1 rounded-sm'
              style={{ backgroundColor: currentStage >= 1 ? '#E91C8F' : '#E5E7EB' }}
            ></div>
            {/* Stage 2 - Active/Completed */}
            <div
              className='h-1 flex-1 rounded-sm'
              style={{ backgroundColor: currentStage >= 2 ? '#E91C8F' : '#E5E7EB' }}
            ></div>
            {/* Stage 3 - Active/Completed */}
            <div
              className='h-1 flex-1 rounded-sm'
              style={{ backgroundColor: currentStage >= 3 ? '#E91C8F' : '#E5E7EB' }}
            ></div>
            {/* Stage 4 - Active/Completed */}
            <div
              className='h-1 flex-1 rounded-sm'
              style={{ backgroundColor: currentStage >= 4 ? '#E91C8F' : '#E5E7EB' }}
            ></div>
          </div>
        </div>

        {/* Current Stage Content */}
        {renderCurrentStage()}
      </div>
    </main>
  );
}
