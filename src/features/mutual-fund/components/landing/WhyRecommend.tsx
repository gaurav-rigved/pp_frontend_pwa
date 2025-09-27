export default function WhyRecommend() {
  const features = [
    'SIPs from just ₹100/month',
    'One app to track all investments',
    'Mutual funds from all major AMCs',
    'Research-backed bundles',
    'Goal-based investing & tax-saving ELSS funds',
  ];

  return (
    <section className='bg-[#F6F8FF] py-12 sm:py-16'>
      <div className='mx-auto max-w-screen-2xl px-4 sm:px-6'>
        <h3 className='mb-8 text-center text-xl font-bold text-slate-900 sm:text-xl'>
          Why recommend our mutual funds to your clients?
        </h3>
        <div className='grid grid-cols- gap-6 sm:grid-cols-2 lg:grid-cols-2 lg:gap-4'>
          {features.map((feature, index) => (
            <div key={feature} className='flex items-start gap-3'>
              <span className='mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-white text-sm font-medium text-[var(--ef-secondary)] shadow-sm'>
                {index + 1}
              </span>
              <span className='text-lg font-semibold text-slate-700'>{feature}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
