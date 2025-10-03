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
    <section className='py-12 sm:py-16 bg-[#FDFAFF]'>
      <div className='px-8 sm:px-10'>
        <h2 className='mb-6 text-center text-xl font-semibold text-[var(--ef-primary)] sm:mb-10 sm:text-2xl'>
          Why choose EduFund for mutual funds?
        </h2>
        {/* First row with 3 cards */}
        <div className='mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
          {items.slice(0, 3).map(({ title, desc }) => (
            <Card key={title} className='border-[var(--ef-card)] bg-white'>
              <CardHeader>
                <CheckCircle2 className='mb-3 size-7 shrink-0 text-green-400' />
                <CardTitle className='text-base font-semibold'>{title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className='text-sm text-slate-600'>{desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Second row centered with 2 cards */}
        <div className='mx-auto mt-4 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2'>
          {items.slice(3).map(({ title, desc }) => (
            <Card key={title} className='border-[var(--ef-card)] bg-white'>
              <CardHeader>
                <CheckCircle2 className='mb-3 size-7 shrink-0 text-green-400' />
                <CardTitle className='text-base font-semibold'>{title}</CardTitle>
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
