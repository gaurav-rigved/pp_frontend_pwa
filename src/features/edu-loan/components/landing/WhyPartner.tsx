export default function WhyPartner() {
  const benefits = [
    "Expert loan advisors to guide every case",
    "₹300+ Cr already disbursed", 
    "Fastest partner payouts in the industry",
    "Attractive commission structure",
    "Dedicated RM, available 24/7",
    "Regional language support for your clients"
  ];

  return (
    <section className="py-8 sm:py-12 bg-slate-50">
      <div className="mx-auto max-w-screen-2xl px-4 sm:px-6">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Why partner with EduFund for loans?
          </h2>
        </div>
        
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-2 max-w-4xl mx-auto">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-start gap-3 p-4 bg-white rounded-lg shadow-sm">
              <div className="flex-shrink-0 w-6 h-6   rounded-full flex items-center justify-center text-sm font-semibold mt-0.5">
                {index + 1}
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                {benefit}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}