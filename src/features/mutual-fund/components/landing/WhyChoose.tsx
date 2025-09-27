import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';

export default function WhyChoose() {
  const items = [
    {
      title: 'Seamless integration with BSE',
      desc: 'Real-time validation and submission to minimise rejections.',
    },
    {
      title: 'Faster processing',
      desc: 'Same-day NAV if payment completes before cut-off time.',
    },
    {
      title: 'High loan limits',
      desc: 'Easy eKYC for new customer transactions.',
    },
    {
      title: 'Wide coverage',
      desc: 'Access to all AMCs through a single platform.',
    },
    {
      title: 'Easy SIP setup & reporting',
      desc: 'Simple to start with detailed client-level reporting.',
    },
  ];

  return (
    <section className='py-12 sm:py-16'>
      <div className='mx-auto max-w-screen-2xl px-4 sm:px-6'>
        <h2 className='mb-6 text-center text-xl font-semibold text-[var(--ef-primary)] sm:mb-10 sm:text-2xl'>
          Why choose EduFund for mutual funds?
        </h2>
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
          {items.map(({ title, desc }) => (
            <Card key={title} className='border-[var(--ef-card)] bg-white'>
              <CardHeader>
                <div className='flex items-center gap-3'>
                  <CheckCircle2 className='mt-0.5 size-7 shrink-0 text-green-300' />
                  <CardTitle className='text-base font-semibold'>{title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className='text-sm text-slate-600'>{desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
