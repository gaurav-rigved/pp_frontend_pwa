import { SummaryCard } from '../components/SummaryCard';
import { BasicDetailsSection } from '../components/BasicDetailsSection';
import { BankDetailsSection } from '../components/BankDetailsSection';
// import { NomineeDetailsSection } from '../components/NomineeDetailsSection';
import { RmDetailsSection } from '../components/RmDetailsSection';
import { ProductsSection } from '../components/ProductsSection';
import { AgreementsSection } from '../components/AgreementsSection';
import { ArnDetailsSection } from '../components/ArnDetailsSection';
import { KartaDetailsSection } from '../components/KartaDetailsSection';
// import { AuthorizedSignatorySection } from '../components/AuthorizedSignatorySection';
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

  return (
    <main className='min-h-dvh bg-[var(--ef-bg)] text-[var(--ef-text)]'>
      <div className='mx-auto max-w-screen-2xl px-4 py-4 sm:px-6 sm:py-6'>
        <h1 className='mb-4 text-xl font-semibold text-[var(--ef-primary)] sm:text-2xl'>
          Profile details
        </h1>

        <SummaryCard partner={partner} isLoading={isLoading} />

        <div className='mt-4 space-y-4'>
          <BasicDetailsSection partner={partner} isLoading={isLoading} />
          {/* <AuthorizedSignatorySection partner={partner} isLoading={isLoading} /> */}
          <KartaDetailsSection partner={partner} isLoading={isLoading} />
          <ArnDetailsSection partner={partner} isLoading={isLoading} />
          <BankDetailsSection partner={partner} isLoading={isLoading} />

          {/* <NomineeDetailsSection /> */}
          <RmDetailsSection partner={partner} isLoading={isLoading} />
          <ProductsSection partner={partner} isLoading={isLoading} />
          <AgreementsSection partner={partner} isLoading={isLoading} />
        </div>
      </div>
    </main>
  );
}
