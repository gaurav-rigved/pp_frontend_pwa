export interface ProfileAddress {
  street?: string;
  city?: string;
  state?: string;
  pinCode?: string;
  country: string;
}

export interface PersonalDetails {
  address: ProfileAddress;
  firstName: string;
  lastName: string;
  mobile: string;
  email: string;
}

export interface AuthorizedSignatory {
  name?: string;
  mobile?: string;
  email?: string;
  [key: string]: unknown;
}

export interface KartaDetails {
  name?: string;
  mobile?: string;
  email?: string;
  address?: ProfileAddress;
  [key: string]: unknown;
}

export interface BusinessDetails {
  authorizedSignatory: AuthorizedSignatory;
}

export interface VerificationStatus {
  pan: {
    verified: boolean;
    verifiedAt: string;
  };
  digilocker: {
    verified: boolean;
  };
  mfActivated: boolean;
  loanActivated: boolean;
  mfActivatedAt?: string;
}

export interface AuthServiceRef {
  authUserId: string;
  syncedAt: string;
  syncStatus: string;
}

export interface Assignment {
  assignedAt: string;
  previousAssignments: string[];
}

export interface BasicDetails {
  address: ProfileAddress;
  authorizedSignatory: AuthorizedSignatory;
  kartaDetails: KartaDetails;
  mobile: string;
  email: string;
  gender?: string;
  dob?: string;
  gstin?: string;
  businessName?: string;
}

export interface ArnDetails {
  arnNumber: string;
  issueDate: string;
  expiryDate: string;
  arnHolderName: string;
  isVerified: boolean;
}

export interface BankDetails {
  bankName: string;
  accountNumber: string;
  ifscCode: string;
  accountHolderName: string;
  status: string;
  verifiedAt: string;
}

export interface RmDetails {
  name: string;
  mobile: string;
  email: string;
  assignedAt: string;
}

export interface ProductStatus {
  status: 'ACTIVE' | 'INACTIVE';
  revenueSharing?: number;
  activatedAt?: string;
}

export interface Products {
  mutualFund: ProductStatus;
  educationLoan: ProductStatus;
}

export interface AgreementDetails {
  activationDate?: string;
  agreementTemplate?: string;
  signedAt?: string;
  signerName?: string;
  signerEmail?: string;
  acceptedAt?: string;
  version?: string;
}

export interface Agreements {
  mutualFund: AgreementDetails;
  educationLoan: AgreementDetails;
  platformAgreement: AgreementDetails;
  termsConditions: AgreementDetails;
  privacyPolicy: AgreementDetails;
  disclaimer: AgreementDetails;
}

// Nominee related interfaces
export interface NomineeAddress {
  street: string;
  city: string;
  state: string;
  pinCode: string;
  country: string;
}

export interface ContactDetails {
  mobile: string;
  email: string;
}

export interface IdentityDetails {
  identityType: 'AADHAAR' | 'PAN' | 'PASSPORT' | 'VOTER_ID';
  identityNumber: string;
  identityDocumentPath?: string;
}

export interface GuardianDetails {
  name: string;
  relationship: string;
  contactDetails: ContactDetails;
  panNumber: string;
  address: NomineeAddress;
}

export interface NomineeDocument {
  documentType: 'IDENTITY_PROOF' | 'GUARDIAN_DOCUMENTS' | 'ADDRESS_PROOF';
  documentPath: string;
}

export interface NomineeDetails {
  name: string;
  dateOfBirth: string;
  relationship: 'SPOUSE' | 'SON' | 'DAUGHTER' | 'MOTHER' | 'FATHER' | 'SIBLING' | 'OTHER';
  allocationPercentage: number;
  address: NomineeAddress;
  contactDetails?: ContactDetails;
}

export interface Nominee {
  _id: string;
  id: string;
  name: string;
  dateOfBirth: string;
  relationship: 'SPOUSE' | 'SON' | 'DAUGHTER' | 'MOTHER' | 'FATHER' | 'SIBLING' | 'OTHER';
  allocationPercentage: number;
  isMinor: boolean;
}

// Extended nominee interface for API operations (with detailed structure)
export interface DetailedNominee {
  _id: string;
  id: string;
  nomineeDetails: NomineeDetails;
  identityDetails: IdentityDetails;
  guardianDetails?: GuardianDetails;
  documents: NomineeDocument[];
  isMinor: boolean;
  status: 'ACTIVE' | 'INACTIVE';
  createdAt: string;
  updatedAt: string;
}

// API Request interfaces - these return DetailedNominee
export interface AddNomineeRequest {
  nomineeDetails: NomineeDetails;
  identityDetails: IdentityDetails;
  guardianDetails?: GuardianDetails;
  documents: NomineeDocument[];
}

export interface UpdateNomineeRequest {
  nomineeDetails?: Partial<NomineeDetails>;
  identityDetails?: Partial<IdentityDetails>;
  guardianDetails?: Partial<GuardianDetails>;
  documents?: NomineeDocument[];
}

export interface Profile {
  basicDetails: BasicDetails;
  arnDetails: ArnDetails;
  bankDetails: BankDetails;
  rmDetails: RmDetails;
  products: Products;
  agreements: Agreements;
  nominees: Nominee[];
}

export interface VerificationProgress {
  completed: number;
  total: number;
  percentage: number;
}

export interface CanActivateServices {
  mutualFunds: boolean;
  loans: boolean;
}

export interface Stats {
  verificationProgress: VerificationProgress;
  canActivateServices: CanActivateServices;
}

export interface Partner {
  _id: string;
  partnerId: string;
  partnerType: string;
  personalDetails: PersonalDetails;
  businessDetails: BusinessDetails;
  verification: VerificationStatus;
  authServiceRef: AuthServiceRef;
  assignment: Assignment;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  fullName: string;
  id: string;
  profile: Profile;
  stats: Stats;
}

export interface ProfileApiResponse {
  success: boolean;
  message: string;
  timestamp: string;
  data: {
    partner: Partner;
    lastUpdated: string;
  };
}

// Update personal details request
export interface UpdatePersonalDetailsRequest {
  personalDetails: {
    firstName: string;
    lastName: string;
    mobile: string;
    dob: string;
  };
}

// GST details request
export interface UpdateGstDetailsRequest {
  gstNumber: string;
  businessName: string;
}

// API response for updates
export interface UpdateApiResponse {
  success: boolean;
  message: string;
  timestamp: string;
}
