export default function Hero() {
  return (
    <section className='relative'>
      <div className='mx-auto max-w-screen-2xl px-4 sm:px-6'>
        <div className='relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#2E4FE0] to-[#032deb] text-white'>
          <div className='grid grid-cols-1 gap-3 p-4 md:grid-cols-2 md:p-6 lg:p-8'>
            <div className='flex flex-col justify-center gap-2'>
              <h1 className='text-xl font-semibold leading-tight sm:text-2xl'>
                Join EduFund's partner program
              </h1>
              <p className='text-white/80 text-sm'>One platform. More earnings. More impact.</p>
            </div>
            <div className='relative flex items-center justify-center md:block'>
              {/* Jar/Piggy Bank Illustration */}
              <div className='relative'>
                <div className='relative z-10 flex h-32 w-32 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm border border-white/20'>
                  <div className='h-20 w-14 rounded-t-full bg-white/20 relative'>
                    {/* Jar body */}
                    <div className='absolute top-0 left-1/2 -translate-x-1/2 w-3 h-2 bg-white/30 rounded-t-lg'></div>
                    {/* Coins inside jar */}
                    <div className='absolute top-4 left-2 w-2 h-2 rounded-full bg-yellow-300/80'></div>
                    <div className='absolute top-6 right-3 w-1.5 h-1.5 rounded-full bg-yellow-400/70'></div>
                    <div className='absolute top-8 left-3 w-1.5 h-1.5 rounded-full bg-yellow-300/60'></div>
                    <div className='absolute top-10 right-2 w-2 h-2 rounded-full bg-yellow-400/80'></div>
                    <div className='absolute bottom-4 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-yellow-300/70'></div>
                  </div>
                </div>
                {/* Background circles */}
                <div className='absolute -top-2 -right-2 h-8 w-8 rounded-full bg-white/5'></div>
                <div className='absolute -bottom-3 -left-3 h-6 w-6 rounded-full bg-white/5'></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
