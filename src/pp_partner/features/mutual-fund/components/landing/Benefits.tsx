import { CheckSquare2Icon } from 'lucide-react';
import dashboardSnippet from '@/assets/images/landing/dashboard-snippet.png';

export default function Benefits() {
  const points = [
    'Pro dashboard for easy status tracking',
    '100% digital, paperless process',
    '10x AUM growth with 5,000+ mutual funds',
    'Attractive revenue sharing',
    'Zero operational cost',
    'Incentives for account opening',
  ];

  return (
    <section className='py-12 sm:py-16 bg-white'>
      <div className='px-8 sm:px-10'>
        <h3 className='mb-8 text-center text-xl font-bold text-slate-900 sm:text-xl'>
          Earn more. Spend less.
        </h3>
        <div className='grid grid-cols-1 items-start gap-8 md:grid-cols-5'>
          <ul className='space-y-3 md:col-span-3'>
            {points.map(p => (
              <li key={p} className='flex items-start gap-3'>
                <CheckSquare2Icon className='mt-0.5 size-5 shrink-0 text-green-400' />
                <span className='text-base text-slate-700'>{p}</span>
              </li>
            ))}
          </ul>
          <div className=' w-full  md:col-span-2 md:justify-end'>
            <img
              src={dashboardSnippet}
              alt='Sample dashboard preview'
              className='w-full max-w-[420px] h-auto rounded-xl '
            />
          </div>
        </div>
      </div>
    </section>
  );
}
