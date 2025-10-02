import { Card } from '@/components/ui/card';
import logo from '@/assets/images/landing/logo.png';

export default function CTASection() {
  return (
    <section className='py-10 sm:py-14'>
      <div className='mx-auto max-w-screen-xl px-4 sm:px-6'>
        <Card className='overflow-hidden rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 border-0 shadow-[0_18px_44px_-24px_rgba(2,18,64,0.35)]'>
          <div className='grid grid-cols-1 items-center gap-6 p-6 md:grid-cols-3 md:p-8'>
            <div className='md:col-span-2 space-y-2'>
              <h2 className='text-xl font-bold text-slate-900 sm:text-2xl'>
                Join 200+ partners growing with EduFund.
              </h2>
              <p className='text-base text-slate-600'>
                Start earning more, serving better, and scaling faster — all on one platform.
              </p>
            </div>

            <div className='flex justify-center md:justify-end'>
              <div className='flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-md'>
                <img src={logo} alt='edufund logo' />
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
