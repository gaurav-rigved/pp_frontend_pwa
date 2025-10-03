export interface OnboardingFormData {
  // Stage 1 - Partner Details
  partnerType: 'individual' | 'corporate' | 'huf';
  panNumber: string;
  euin: string;
  mobileNumber: string;
  arnNumber: string;
  arnHolderName: string;
  emailId: string;
  arnCertificate: File | null;
  authorizedName: string;
  authorizedEmail: string;
  authorizedMobile: string;

  // Stage 2 - Upload Details
  cinNumber: string;
  corporatePan: File | null;

  // Stage 3 - Bank Verification
  bankAccountVerified?: boolean;

  // Stage 4 - Agreement
  agreementAccepted: boolean;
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
