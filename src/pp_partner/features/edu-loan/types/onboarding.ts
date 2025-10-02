export interface OnboardingFormData {
  // Stage 1 - Partner Details
  partnerType: 'individual' | 'corporate' | 'huf';
  panNumber: string;
  mobileNumber: string;
  emailId: string;
  authorizedName: string;
  authorizedEmail: string;
  authorizedMobile: string;

  // Stage 2 - Aadhaar Verification
  aadhaarVerified?: boolean;

  // Stage 3 - Bank Verification
  bankAccountVerified?: boolean;
  bankName?: string;
  ifscCode?: string;
  accountNumber?: string;
  accountType?: 'Savings' | 'Current';

  // Reserved for future stages
  agreementAccepted?: boolean;
}

export interface StageProps {
  data: OnboardingFormData;
  onDataChange: (
    field: keyof OnboardingFormData,
    value: OnboardingFormData[keyof OnboardingFormData]
  ) => void;
  onNext: () => void;
  onPrevious?: () => void;
  onComplete?: () => void;
}
