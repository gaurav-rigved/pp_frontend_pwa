import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';

export default function EarnWithEase() {
  const features = [
    {
      title: 'Wide lender network',
      description: 'Access to 15+ partner lenders',
      icon: <CheckCircle className='h-5 w-5 text-green-500' />,
    },
    {
      title: 'Rapid approval',
      description: 'Loan approved in just 72 hours',
      icon: <CheckCircle className='h-5 w-5 text-green-500' />,
    },
    {
      title: 'High loan limits',
      description: 'Unsecured loans up to ₹75 Cr, secured up to ₹5 Cr',
      icon: <CheckCircle className='h-5 w-5 text-green-500' />,
    },
    {
      title: 'Flexible terms',
      description: 'Loans available without an admit letter and with zero processing fees',
      icon: <CheckCircle className='h-5 w-5 text-green-500' />,
    },
    {
      title: 'Fast payout',
      description: 'Payouts are made 2 weeks after loan disbursement',
      icon: <CheckCircle className='h-5 w-5 text-green-500' />,
    },
  ];

  return (
    <section className='py-10 sm:py-14'>
      <div className='mx-auto max-w-screen-xl px-4 sm:px-6'>
        <div className='text-center mb-10'>
          <h2 className='text-2xl font-bold text-slate-900 sm:text-3xl mb-2'>Earn with ease</h2>
          <p className='text-base text-slate-600 sm:text-lg'>
            Offer your clients faster, simpler ed-loans for both domestic & international
            universities.
          </p>
        </div>

        {/* 3 + 2 centered grid like Figma */}
        <div className='mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
          {features.slice(0, 3).map((feature, index) => (
            <Card
              key={index}
              className='border bg-white border-slate-200/70 shadow-[0_10px_24px_-12px_rgba(2,18,64,0.10)] hover:shadow-[0_14px_32px_-12px_rgba(2,18,64,0.16)] transition-shadow duration-200'
            >
              <CardHeader className='pb-2'>
                <div className='flex items-center gap-2'>
                  {feature.icon}
                  <h3 className='font-semibold text-slate-900 text-sm'>{feature.title}</h3>
                </div>
              </CardHeader>
              <CardContent className='pt-0 pb-5'>
                <p className='text-xs text-slate-600 leading-relaxed'>{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* second row centered with 2 cards */}
        <div className='mx-auto mt-4 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2'>
          {features.slice(3).map((feature, index) => (
            <Card
              key={index}
              className='border bg-white border-slate-200/70 shadow-[0_10px_24px_-12px_rgba(2,18,64,0.10)] hover:shadow-[0_14px_32px_-12px_rgba(2,18,64,0.16)] transition-shadow duration-200'
            >
              <CardHeader className='pb-2'>
                <div className='flex items-center gap-2'>
                  {feature.icon}
                  <h3 className='font-semibold text-slate-900 text-sm'>{feature.title}</h3>
                </div>
              </CardHeader>
              <CardContent className='pt-0 pb-5'>
                <p className='text-xs text-slate-600 leading-relaxed'>{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
