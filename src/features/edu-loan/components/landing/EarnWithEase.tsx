import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";

export default function EarnWithEase() {
  const features = [
    {
      title: "Wide lender network",
      description: "Access to 15+ partner lenders",
      icon: <CheckCircle className="h-5 w-5 text-green-500" />
    },
    {
      title: "Rapid approval",
      description: "Loan approved in just 72 hours",
      icon: <CheckCircle className="h-5 w-5 text-green-500" />
    },
    {
      title: "High loan limits",
      description: "Unsecured loans up to ₹75 Cr, secured up to ₹5 Cr",
      icon: <CheckCircle className="h-5 w-5 text-green-500" />
    },
    {
      title: "Flexible terms",
      description: "Loans available without an admit letter and with zero processing fees",
      icon: <CheckCircle className="h-5 w-5 text-green-500" />
    },
    {
      title: "Fast payout",
      description: "Payouts are made 2 weeks after loan disbursement",
      icon: <CheckCircle className="h-5 w-5 text-green-500" />
    }
  ];

  return (
    <section className="py-8 sm:py-12">
      <div className="mx-auto max-w-screen-2xl px-4 sm:px-6">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl mb-2">
            Earn with ease
          </h2>
          <p className="text-base text-slate-600 sm:text-lg">
            Offer your clients faster, simpler solutions for both domestic & international universities.
          </p>
        </div>
        
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
          {features.map((feature, index) => (
            <Card key={index} className="border border-slate-200 hover:shadow-md transition-shadow duration-200">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  {feature.icon}
                  <h3 className="font-semibold text-slate-900 text-sm">
                    {feature.title}
                  </h3>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-xs text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}