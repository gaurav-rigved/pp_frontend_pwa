import Hero from './Hero';
import WhyChoose from './WhyChoose';
import Benefits from './Benefits';
import WhyRecommend from './WhyRecommend';
import Logos from './Logos';
import CTA from './CTA';

export default function FullLanding() {
  return (
    <main className='min-h-dvh bg-[var(--ef-bg)] text-slate-800'>
      <div className='mx-auto max-w-[1131px] space-y-6 py-6 sm:py-8'>
        <Hero />
        <WhyChoose />
        <Benefits />
        <WhyRecommend />
        <Logos />
        <CTA />
      </div>
    </main>
  );
}
