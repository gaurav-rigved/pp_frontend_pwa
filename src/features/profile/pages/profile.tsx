import { SummaryCard } from '../components/SummaryCard';
import { BasicDetailsSection } from '../components/BasicDetailsSection';
import { BankDetailsSection } from '../components/BankDetailsSection';
import { NomineeDetailsSection } from '../components/NomineeDetailsSection';
import { RmDetailsSection } from '../components/RmDetailsSection';
import { ProductsSection } from '../components/ProductsSection';
import { AgreementsSection } from '../components/AgreementsSection';
import { ArnDetailsSection } from '../components/ArnDetailsSection';
import { AuthorizedSignatorySection } from '../components/AuthorizedSignatorySection';

export default function ProfilePage() {
  return (
    <main className='min-h-dvh bg-[var(--ef-bg)] text-[var(--ef-text)]'>
      <div className='mx-auto max-w-screen-2xl px-4 py-4 sm:px-6 sm:py-6'>
        <h1 className='mb-4 text-xl font-semibold text-[var(--ef-primary)] sm:text-2xl'>
          Profile details
        </h1>

        <SummaryCard />

        <div className='mt-4 space-y-4'>
          <BasicDetailsSection />
          <AuthorizedSignatorySection />
          <ArnDetailsSection />
          <BankDetailsSection />

          <NomineeDetailsSection />
          <RmDetailsSection />
          <ProductsSection />
          <AgreementsSection />
        </div>
      </div>
    </main>
  );
}
