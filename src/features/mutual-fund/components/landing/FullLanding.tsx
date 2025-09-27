import { ArrowLeft } from 'lucide-react';
import Hero from './Hero';
import WhyChoose from './WhyChoose';
import Benefits from './Benefits';
import WhyRecommend from './WhyRecommend';
import Logos from './Logos';
import CTA from './CTA';

interface FullLandingProps {
  onBack: () => void;
}

export default function FullLanding({ onBack }: FullLandingProps) {
  return (
    <main className='min-h-dvh bg-[var(--ef-bg)] text-slate-800'>
      {/* Back Button */}
      <div className='mx-auto max-w-screen-2xl px-4 sm:px-6 py-4'>
        <button
          onClick={onBack}
          className='flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors'
        >
          <ArrowLeft className='h-4 w-4' />
          Back to Dashboard
        </button>
      </div>

      {/* All Landing Components */}
      <Hero />
      <WhyChoose />
      <Benefits />
      <WhyRecommend />
      <Logos />
      <CTA />
    </main>
  );
}
