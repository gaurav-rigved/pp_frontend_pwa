import { CheckCircle } from 'lucide-react';
import graduationImage from '@/assets/images/landing/graduation.png';

export default function WhyRecommend() {
  const features = [
    'Offers 100+ top universities loans',
    '100% online and paperless',
    'Zero bank visits',
    '48 hours approval',
    'Approval without admit letter',
    'Offers from 15+ leading lenders',
    'Up to ₹70L unsecured loans',
    'Zero processing fee',
    '24/7 dedicated support',
  ];

  return (
    <section className='py-10 sm:py-14 bg-slate-50'>
      <div className='mx-auto max-w-screen-xl px-4 sm:px-6'>
        <div className='text-center mb-8'>
          <h2 className='text-2xl font-bold text-slate-900 sm:text-3xl'>
            Why recommend EduFund loans to your clients?
          </h2>
        </div>

        <div className='grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12'>
          {/* Image */}
          <div className='flex justify-center lg:justify-start'>
            <div className='relative w-full max-w-md'>
              <img
                src={graduationImage}
                alt='graduation image'
                className='w-full h-auto rounded-xl shadow-[0_12px_28px_-16px_rgba(2,18,64,0.25)]'
              />
            </div>
          </div>

          {/* Features Grid */}
          <div className='grid grid-cols-1 gap-3 sm:grid-cols-2 lg:gap-4'>
            {features.map((feature, index) => (
              <div
                key={index}
                className='flex items-start gap-3 rounded-lg bg-white p-3 shadow-[0_10px_20px_-16px_rgba(2,18,64,0.25)]'
              >
                <CheckCircle className='h-5 w-5 text-green-500 flex-shrink-0 mt-0.5' />
                <span className='text-sm text-slate-700 leading-relaxed'>{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
