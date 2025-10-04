import { SummaryCard } from '../components/SummaryCard';
import { BasicDetailsSection } from '../components/BasicDetailsSection';
import { BankDetailsSection } from '../components/BankDetailsSection';
import { NomineeDetailsSection } from '../components/NomineeDetailsSection';
import { RmDetailsSection } from '../components/RmDetailsSection';
import { ProductsSection } from '../components/ProductsSection';
import { AgreementsSection } from '../components/AgreementsSection';
import { ArnDetailsSection } from '../components/ArnDetailsSection';
import { KartaDetailsSection } from '../components/KartaDetailsSection';
import { AuthorizedSignatorySection } from '../components/AuthorizedSignatorySection';
import { useProfile } from '../hooks/useProfile';

export default function ProfilePage() {
  const { data: profileData, isLoading, error } = useProfile();

  if (error) {
    return (
      <main className='min-h-dvh bg-[var(--ef-bg)] text-[var(--ef-text)]'>
        <div className='mx-auto max-w-screen-2xl px-4 py-4 sm:px-6 sm:py-6'>
          <h1 className='mb-4 text-xl font-semibold text-[var(--ef-primary)] sm:text-2xl'>
            Profile details
          </h1>
          <div className='flex items-center justify-center min-h-[400px]'>
            <div className='text-center'>
              <p className='text-[var(--ef-muted)] mb-4'>Failed to load profile data</p>
              <button
                onClick={() => window.location.reload()}
                className='px-4 py-2 bg-[var(--ef-primary)] text-white rounded-md hover:bg-[var(--ef-secondary)] transition-colors'
              >
                Retry
              </button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  const partner = profileData?.partner;
  const partnerType = partner?.partnerType; // "Individual", "Corporate", "HUF"

  // Helper functions to check if sections have data
  const hasNomineeData = () => {
    const nominees = partner?.profile?.nominees;
    return nominees && nominees.length > 0;
  };

  const hasKartaData = () => {
    const kartaDetails = partner?.profile?.basicDetails?.kartaDetails;
    return (
      kartaDetails &&
      Object.keys(kartaDetails).length > 0 &&
      (kartaDetails.name || kartaDetails.mobile || kartaDetails.email || kartaDetails.address)
    );
  };

  const hasAuthorizedSignatoryData = () => {
    const signatory = partner?.profile?.basicDetails?.authorizedSignatory;
    return (
      signatory &&
      Object.keys(signatory).length > 0 &&
      (signatory.name || signatory.mobile || signatory.email)
    );
  };

  const hasBankData = () => {
    const bankDetails = partner?.profile?.bankDetails;
    return (
      bankDetails && (bankDetails.bankName || bankDetails.accountNumber || bankDetails.ifscCode)
    );
  };

  const hasRmData = () => {
    const rmDetails = partner?.profile?.rmDetails;
    return rmDetails && (rmDetails.name || rmDetails.mobile || rmDetails.email);
  };

  const hasArnData = () => {
    const arnDetails = partner?.profile?.arnDetails;
    return arnDetails && (arnDetails.arnNumber || arnDetails.arnHolderName);
  };

  const hasProductsData = () => {
    const products = partner?.profile?.products;
    if (!products) return false;

    // Check if any product is active
    const isMfActive = products.mutualFund?.status === 'ACTIVE';
    const isLoanActive = products.educationLoan?.status === 'ACTIVE';

    return isMfActive || isLoanActive;
  };

  const hasAgreementsData = () => {
    const agreements = partner?.profile?.agreements;
    if (!agreements) return false;

    // Check if any agreement object has data
    const agreementTypes: (keyof typeof agreements)[] = [
      'mutualFund',
      'educationLoan',
      'platformAgreement',
      'termsConditions',
      'privacyPolicy',
      'disclaimer',
    ];

    return agreementTypes.some(type => {
      const agreement = agreements[type];
      return agreement && Object.keys(agreement).length > 0;
    });
  };
  const isNewUser = () => {
    // A user is considered "new" if they have no data in any optional sections
    const hasAnyOptionalData =
      hasNomineeData() ||
      hasKartaData() ||
      hasAuthorizedSignatoryData() ||
      hasBankData() ||
      hasRmData() ||
      hasArnData();

    return !hasAnyOptionalData;
  };

  const shouldShowProductsAndAgreements = () => {
    // Show Products and Agreements if:
    // 1. User has active products OR agreements data, OR
    // 2. User is NOT a new user (has other section data)
    return hasProductsData() || hasAgreementsData() || !isNewUser();
  };

  // Function to render sections based on partner type
  const renderSections = () => {
    const sections = [];

    // Basic details section (always show)
    sections.push(<BasicDetailsSection key='basic' partner={partner} isLoading={isLoading} />);

    // Type-specific sections
    switch (partnerType) {
      case 'Individual':
        if (hasNomineeData()) {
          sections.push(
            <NomineeDetailsSection key='nominee' partner={partner} isLoading={isLoading} />
          );
        }
        break;
      case 'Corporate':
        if (hasAuthorizedSignatoryData()) {
          sections.push(
            <AuthorizedSignatorySection key='signatory' partner={partner} isLoading={isLoading} />
          );
        }
        break;
      case 'HUF':
        if (hasKartaData()) {
          sections.push(
            <KartaDetailsSection key='karta' partner={partner} isLoading={isLoading} />
          );
        }
        break;
      default:
        // Default to Individual if partnerType is not recognized
        if (hasNomineeData()) {
          sections.push(
            <NomineeDetailsSection key='nominee' partner={partner} isLoading={isLoading} />
          );
        }
        break;
    }

    // Conditional end sections
    if (hasArnData()) {
      sections.push(<ArnDetailsSection key='arn' partner={partner} isLoading={isLoading} />);
    }

    if (hasBankData()) {
      sections.push(<BankDetailsSection key='bank' partner={partner} isLoading={isLoading} />);
    }

    if (hasRmData()) {
      sections.push(<RmDetailsSection key='rm' partner={partner} isLoading={isLoading} />);
    }

    // Products and Agreements sections (conditional based on user status)
    if (shouldShowProductsAndAgreements()) {
      sections.push(<ProductsSection key='products' partner={partner} isLoading={isLoading} />);
      sections.push(<AgreementsSection key='agreements' partner={partner} isLoading={isLoading} />);
    }

    return sections;
  };

  return (
    <main className='min-h-dvh bg-[var(--ef-bg)] text-[var(--ef-text)]'>
      <div className='mx-auto max-w-screen-2xl px-4 py-4 sm:px-6 sm:py-6'>
        <h1 className='mb-4 text-xl font-semibold text-[var(--ef-primary)] sm:text-2xl'>
          Profile details
        </h1>

        <SummaryCard partner={partner} isLoading={isLoading} />

        <div className='mt-4 space-y-4'>{renderSections()}</div>
      </div>
    </main>
  );
}
