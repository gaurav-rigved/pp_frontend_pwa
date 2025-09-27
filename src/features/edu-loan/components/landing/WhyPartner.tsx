import { Button } from '@/components/ui/button';

export default function WhyPartner() {
  const benefits = [
    'Expert loan advisors to guide every case',
    '₹300+ Cr already disbursed',
    'Fastest partner payouts in the industry',
    'Attractive commission structure',
    'Dedicated RM, available 24/7',
    'Regional language support for your clients',
  ];

  return (
    <>
      {/* Fixed floating button */}
      <Button className='fixed left-4 top-1/2 -translate-y-1/2 z-50 shadow-[0_12px_28px_-12px_rgba(54,99,235,0.55)] px-6'>
        Activate now
      </Button>

      <section className='py-10 sm:py-14 bg-[#F2FBF8]'>
        <div className='mx-auto max-w-screen-xl px-4 sm:px-6'>
          {/* Header */}
          <div className='mb-8 text-center'>
            <h2 className='text-2xl font-bold text-slate-900 sm:text-3xl'>
              Why partner with EduFund for loans?
            </h2>
          </div>

          <div className='grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-2 max-w-4xl mx-auto'>
            {benefits.map((benefit, index) => (
              <div key={index} className='flex items-start gap-3 p-2 rounded-lg'>
                <div className='flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold mt-0.5 bg-white/70 shadow-sm'>
                  {index + 1}
                </div>
                <p className='text-sm text-slate-700 leading-relaxed'>{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
