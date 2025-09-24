import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, ArrowRight, TrendingUp, Shield, Zap, Globe, BarChart3 } from "lucide-react";
import DesktopBanner from "@/assets/images/landing/image copy 2.png";
import MobileBanner from "@/assets/images/landing/image copy 3.png";

export default function MutualFundActivationPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner - Full Width */}
      <div className="w-full">
        {/* Desktop Banner */}
        <div className="hidden md:block">
          <img 
            src={DesktopBanner} 
            alt="Join EduFund's partner program" 
            className="w-full h-auto"
          />
        </div>
        {/* Mobile Banner */}
        <div className="block md:hidden">
          <img 
            src={MobileBanner} 
            alt="Join EduFund's partner program" 
            className="w-full h-auto"
          />
        </div>
      </div>

      {/* Content Container */}
      <div className="w-full max-w-[1131px] mx-auto px-6 py-6 space-y-14">
        {/* Why Choose EduFund Section */}
        <section>
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Why choose EduFund for mutual funds?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Seamless integration with BSE",
                description: "Real-time transaction validation and submission to minimise rejections.",
                icon: <TrendingUp className="w-6 h-6" />
              },
              {
                title: "Faster processing",
                description: "Same-day NAV if payment is completed and credited before cut-off time.",
                icon: <Zap className="w-6 h-6" />
              },
              {
                title: "High loan limits",
                description: "Easy eKYC for new customer transactions.",
                icon: <Shield className="w-6 h-6" />
              },
              {
                title: "Wide coverage",
                description: "Access to all AMCs through a single platform.",
                icon: <Globe className="w-6 h-6" />
              },
              {
                title: "Easy SIP setup & reporting",
                description: "Simple to start, with detailed client-level reporting.",
                icon: <BarChart3 className="w-6 h-6" />
              }
            ].map((feature, index) => (
              <Card key={index} className="w-[313px] h-[139px] rounded-[8px] border border-[#E8E8F6] bg-white p-4 flex flex-col gap-3 shadow-[0_0_34.52px_0_rgba(19,23,39,0.05)] hover:shadow-lg transition-shadow">
                <CardContent className="p-0 flex-1 flex flex-col">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 flex-shrink-0">
                      <Check className="w-6 h-6" />
                    </div>
                    <div className="flex flex-col gap-2 flex-1">
                      <h3 className="font-semibold text-gray-900 text-lg leading-tight">{feature.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Earn More Section */}
        <section>
          <div className="bg-white rounded-xl shadow-lg p-10">
            <div className="flex flex-col lg:flex-row gap-8">
              <div className="flex-1">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Earn more. Spend less.</h2>
                <div className="space-y-4 mb-8">
                  {[
                    "Pro dashboard for easy status tracking",
                    "100% digital, paperless process",
                    "10x AUM growth with 5,000+ mutual funds",
                    "Attractive revenue sharing",
                    "Zero operational cost",
                    "Incentives for account opening"
                  ].map((benefit, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                        <Check className="w-3 h-3 text-green-600" />
                      </div>
                      <span className="text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex-1">
                <div className="bg-gray-50 rounded-lg p-6 h-80 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl mb-4">📊</div>
                    <p className="text-gray-600">Dashboard Preview</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex justify-center mt-8">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3">
                Activate now
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </section>

        {/* Why Recommend Section */}
        <section>
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Why recommend our mutual funds to your clients?
          </h2>
          <div className="bg-white rounded-xl shadow-lg p-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                "SIPs from just ₹100/month",
                "One app to track all investments",
                "Mutual funds from all major AMCs",
                "Research-backed bundles",
                "Goal-based investing & tax-saving ELSS funds"
              ].map((reason, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-sm">
                    {index + 1}
                  </div>
                  <span className="text-gray-700">{reason}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Fund Providers Section */}
        <section>
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            One platform. 5,000+ regular mutual funds!
          </h2>
          <div className="bg-white rounded-xl shadow-lg p-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                "FRANKLIN TEMPLETON INVESTMENTS",
                "HDFC MUTUAL FUND",
                "SBI MUTUAL FUND",
                "ICICI PRUDENTIAL MUTUAL FUND",
                "DSP MUTUAL FUND",
                "CANARA ROBECO Mutual Fund",
                "AXIS MUTUAL FUND",
                "UTI Mutual Fund"
              ].map((provider, index) => (
                <div key={index} className="text-center p-4 border border-gray-200 rounded-lg">
                  <div className="w-16 h-16 bg-gray-100 rounded-lg mx-auto mb-3 flex items-center justify-center">
                    <span className="text-xs font-bold text-gray-600">LOGO</span>
                  </div>
                  <p className="text-sm font-medium text-gray-700">{provider}</p>
                </div>
              ))}
            </div>
            <p className="text-center text-gray-600 mt-6">... and 40+ more.</p>
          </div>
        </section>

        {/* CTA Section */}
        <section>
          <div className="bg-gradient-to-r from-green-400 to-green-500 text-white rounded-xl p-10 text-center">
            <div className="flex items-center justify-center mb-6">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-3xl font-bold">e</span>
              </div>
            </div>
            <h2 className="text-3xl font-bold mb-4">Join 200+ partners growing with EduFund.</h2>
            <p className="text-xl text-green-100 mb-6">
              Start earning more, serving better, and scaling faster — all on one platform.
            </p>
            <Button size="lg" className="bg-white text-green-600 hover:bg-gray-100 px-8 py-3">
              Get Started
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
