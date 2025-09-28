import MutualDeskHero from '@/assets/images/landing/mutual-hero-desktop.png';
import MutualMobHero from '@/assets/images/landing/mutual-hero-mobile.png';

export default function Hero() {
  return (
    <section className='pt-6 sm:pt-10'>
      <div className='mx-auto max-w-screen-xl px-4 sm:px-6 '>
        <div className='relative overflow-hidden rounded-[28px] shadow-[0_32px_80px_-30px_rgba(20,34,99,0.45)]'>
          <picture>
            <source media='(min-width: 768px)' srcSet={MutualDeskHero} />
            <img
              src={MutualMobHero}
              alt='EduFund mutual fund partner hero'
              className='h-full w-full object-cover'
            />
          </picture>
        </div>
      </div>
    </section>
  );
}
