import HeroSection from './HeroSection';
import EarnWithEase from './EarnWithEase';
import WhyPartner from './WhyPartner';
import LoanCoverage from './LoanCoverage';
import WhyRecommend from './WhyRecommend';
import CTASection from './CTASection';

export default function FullLanding() {
  return (
    <main className='min-h-dvh bg-[var(--ef-bg)] text-slate-800'>
      <div className='mx-auto max-w-[1131px] space-y-6 py-6 sm:py-8'>
        <HeroSection />
        <EarnWithEase />
        <WhyPartner />
        <LoanCoverage />
        <WhyRecommend />
        <CTASection />
      </div>
    </main>
  );
}
