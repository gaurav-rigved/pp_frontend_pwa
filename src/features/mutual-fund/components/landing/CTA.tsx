import logo from '@/assets/images/landing/logo.png';

export default function CTA() {
  return (
    <section className='pb-16'>
      <div className='mx-auto max-w-screen-2xl px-4 sm:px-6'>
        <div className='overflow-hidden rounded-2xl bg-gradient-to-r from-[#E8F4FD] to-[#F0F4FF]'>
          <div className='grid grid-cols-1 items-center gap-6 p-6 md:grid-cols-3 md:p-10'>
            <div className='md:col-span-2'>
              <h4 className='text-xl font-semibold text-[var(--ef-text)] md:text-2xl'>
                Join 200+ partners growing with EduFund.
              </h4>
              <p className='mt-2 text-base text-[var(--ef-muted)]'>
                Start earning more, serving better, and scaling faster — all on one platform.
              </p>
            </div>
            <div className='flex items-center justify-center md:justify-end'>
              <div className='flex size-16 items-center justify-center rounded-full '>
                <img src={logo} alt='EduFund Logo' className='size-10' />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
