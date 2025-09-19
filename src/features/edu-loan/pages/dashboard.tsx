import HeroSection from "../components/landing/HeroSection";
import EarnWithEase from "../components/landing/EarnWithEase";
import WhyPartner from "../components/landing/WhyPartner";
import LoanCoverage from "../components/landing/LoanCoverage";
import WhyRecommend from "../components/landing/WhyRecommend";
import CTASection from "../components/landing/CTASection";

export default function EduLoanDashboard() {
  return (
    <main className="min-h-screen bg-white">
      <div className="space-y-0">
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
