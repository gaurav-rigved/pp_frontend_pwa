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
    <section className='py-12 sm:py-16'>
      <div className='mx-auto max-w-screen-2xl px-4 sm:px-6'>
        <h3 className='mb-8 text-center text-xl font-bold text-slate-900 sm:text-xl'>
          Earn more. Spend less.
        </h3>
        <div className='grid grid-cols-1 items-start gap-8 md:grid-cols-2'>
          <ul className='space-y-3'>
            {points.map(p => (
              <li key={p} className='flex items-start gap-3'>
                <CheckSquare2Icon className='mt-0.5 size-5 shrink-0 text-green-400' />
                <span className='text-sm text-slate-700'>{p}</span>
              </li>
            ))}
          </ul>
          <div className='mx-auto w-full max-w-md rounded-xl border border-[var(--ef-card)] bg-white p-4 shadow-sm'>
            <img
              src={dashboardSnippet}
              alt='Sample dashboard preview'
              className='h-48 w-full rounded-lg object-cover'
            />
          </div>
        </div>
      </div>
    </section>
  );
}
