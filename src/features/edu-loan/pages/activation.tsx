import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, ArrowRight, GraduationCap, Clock, DollarSign, FileText, Zap, Users, Globe, Shield } from "lucide-react";
import EduDesktopBanner from "@/assets/images/landing/edu-loan-hero-desktop.png";
import EduMobileBanner from "@/assets/images/landing/edu-loan-hero-mobile.png";

export default function EducationLoanActivationPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner - Full Width */}
      <div className="w-full">
        {/* Desktop Banner */}
        <div className="hidden md:block">
          <img 
            src={EduDesktopBanner} 
            alt="Empower student dreams, grow your earnings" 
            className="w-full h-auto"
          />
        </div>
        {/* Mobile Banner */}
        <div className="block md:hidden">
          <img 
            src={EduMobileBanner} 
            alt="Empower student dreams, grow your earnings" 
            className="w-full h-auto"
          />
        </div>
      </div>

      {/* Content Container */}
      <div className="w-full max-w-[1131px] mx-auto px-6 py-6 space-y-14">
        {/* Earn with Ease Section */}
        <section>
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">Earn with ease</h2>
          <p className="text-center text-gray-600 mb-12">
            Offer your clients faster, simpler ed-loans for both domestic & international universities.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Wide lender network",
                description: "Access to 18+ partner lenders.",
                icon: <Globe className="w-6 h-6" />
              },
              {
                title: "Rapid approval",
                description: "Loans approved in just 72 hours.",
                icon: <Clock className="w-6 h-6" />
              },
              {
                title: "High loan limits",
                description: "Unsecured loans up to ₹1.25 Cr, secured up to ₹3 Cr.",
                icon: <DollarSign className="w-6 h-6" />
              },
              {
                title: "Flexible terms",
                description: "Loans available without an admit letter and with zero processing fees.",
                icon: <FileText className="w-6 h-6" />
              },
              {
                title: "Fast payout",
                description: "Payouts are made 2 weeks after loan disbursement.",
                icon: <Zap className="w-6 h-6" />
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

        {/* Why Partner Section */}
        <section>
          <div className="bg-white rounded-xl shadow-lg p-10">
            <div className="flex flex-col lg:flex-row gap-8">
              <div className="flex-1">
                <h2 className="text-3xl font-bold text-gray-900 mb-8">Why partner with EduFund for loans?</h2>
                <div className="space-y-4">
                  {[
                    "Expert loan advisors to guide every case",
                    "₹300+ Cr already disbursed",
                    "Fastest partner payouts in the industry",
                    "Attractive commission structure",
                    "Dedicated RM, available 24/7",
                    "Regional language support for your clients"
                  ].map((benefit, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-sm">
                        {index + 1}
                      </div>
                      <span className="text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex-1 flex items-center justify-center">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4">
                  Activate now
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* What Loans Cover Section */}
        <section>
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            What does an education loans cover?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Tuition fees",
                description: "Cover all educational expenses",
                icon: <GraduationCap className="w-8 h-8" />
              },
              {
                title: "Living expenses",
                description: "Accommodation and daily costs",
                icon: <DollarSign className="w-8 h-8" />
              },
              {
                title: "Travel costs",
                description: "International and domestic travel",
                icon: <FileText className="w-8 h-8" />
              },
              {
                title: "Other academic related expenses",
                description: "Books, equipment, and more",
                icon: <Shield className="w-8 h-8" />
              }
            ].map((item, index) => (
              <Card key={index} className="p-8 text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mx-auto mb-4">
                    {item.icon}
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Why Recommend Section */}
        <section>
          <div className="bg-white rounded-xl shadow-lg p-10">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
              Why recommend EduFund loans to your clients?
            </h2>
            <div className="flex flex-col lg:flex-row gap-8">
              <div className="flex-1">
                <div className="bg-gray-100 rounded-lg p-8 h-64 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-4">🎓</div>
                    <p className="text-gray-600">Graduation Celebration</p>
                  </div>
                </div>
              </div>
              <div className="flex-1">
                <div className="grid grid-cols-1 gap-4">
                  {[
                    "Offers 100+ top universities loans",
                    "100% online and paperless",
                    "Zero bank visits",
                    "48 hours approval",
                    "Approval without admit letter",
                    "Offers from 15+ leading lenders",
                    "Up to ₹70L unsecured loans",
                    "Zero processing fee",
                    "24/7 dedicated support"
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
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section>
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl p-10 text-center">
            <div className="flex items-center justify-center mb-6">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-3xl font-bold">e</span>
              </div>
            </div>
            <h2 className="text-3xl font-bold mb-4">Join 200+ partners growing with EduFund.</h2>
            <p className="text-xl text-blue-100 mb-6">
              Start earning more, serving better, and scaling faster — all on one platform.
            </p>
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3">
              Get Started
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
