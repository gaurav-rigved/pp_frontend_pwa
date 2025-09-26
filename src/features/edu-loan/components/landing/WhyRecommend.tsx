import { CheckCircle } from "lucide-react";
import graduationImage from "@/assets/images/landing/graduation.png";

export default function WhyRecommend() {
  const features = [
    "Offers 100+ top universities loans",
    "100% online and paperless",
    "Zero bank visits",
    "48 hours approval",
    "Approval without admit letter",
    "Offers from 15+ leading lenders",
    "Up to ₹70L unsecured loans",
    "Zero processing fee",
    "24/7 dedicated support"
  ];

  return (
    <section className="py-6 sm:py-8 bg-slate-50">
      <div className="mx-auto max-w-screen-2xl px-4 sm:px-6">
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Why recommend EduFund loans to your clients?
          </h2>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Image */}
          <div className="flex justify-center lg:justify-start">
            <div className="relative w-full max-w-md">
              <img
                src={graduationImage}
                alt="graduation image"
                className="w-full h-auto rounded-lg shadow-sm"
              />
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-white/50">
                <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-slate-700 leading-relaxed">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
