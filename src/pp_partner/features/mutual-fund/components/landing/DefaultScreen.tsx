import AlertBanner from '../inactive/AlertBanner';
import MainContent from '../inactive/MainContent';
import Illustration from '../inactive/Illustration';

interface DefaultScreenProps {
  onLearnMore: () => void;
  onActivate: () => void;
}

export default function DefaultScreen({ onLearnMore, onActivate }: DefaultScreenProps) {
  return (
    <main className='min-h-dvh bg-[var(--ef-bg)] text-slate-800'>
      <div className='mx-auto max-w-screen-2xl px-4 sm:px-6 py-6'>
        <AlertBanner />
        <div className='bg-white rounded-lg border border-slate-200 shadow-sm p-6 relative'>
          <MainContent onLearnMore={onLearnMore} onActivate={onActivate} />
          <Illustration />
        </div>
      </div>
    </main>
  );
}
