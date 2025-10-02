import { getBasicProfileDetails } from '../../../../utils/profileStorage';

interface MainContentProps {
  onLearnMore: () => void;
  onActivate: () => void;
}

export default function MainContent({ onLearnMore, onActivate }: MainContentProps) {
  const profileDetails = getBasicProfileDetails();
  const firstName = profileDetails?.firstName || 'Partner';

  return (
    <div className='space-y-4 pr-20'>
      <div>
        <h1 className='text-3xl font-bold text-slate-900 mb-3'>Mutual funds</h1>
        <p className='text-base text-slate-600'>
          Ready to boost your income, {firstName}? Activate mutual funds on EduFund and start
          earning high commissions.
        </p>
      </div>

      <div className='flex flex-col sm:flex-row gap-3'>
        <button
          onClick={onLearnMore}
          className='px-5 py-2.5 border-2 border-[var(--ef-primary)] text-[var(--ef-primary)] rounded-lg font-medium hover:bg-[var(--ef-primary)] hover:text-white transition-colors text-sm'
        >
          Learn more
        </button>
        <button
          onClick={onActivate}
          className='px-5 py-2.5 bg-[var(--ef-primary)] text-white rounded-lg font-medium hover:bg-[var(--ef-primary)]/90 transition-colors text-sm'
        >
          Activate now
        </button>
      </div>
    </div>
  );
}
