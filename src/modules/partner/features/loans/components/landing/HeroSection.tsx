import { Card } from '@/components/ui/card';
import EduDeskHero from '@/assets/images/landing/edu-loan-hero-desktop.png';
import EduMobHero from '@/assets/images/landing/edu-loan-hero-mobile.png';

export default function HeroSection() {
  return (
    <section className='pt-6 sm:pt-10'>
      <div className='mx-auto max-w-screen-xl px-4 sm:px-6'>
        <Card className='relative overflow-hidden rounded-[28px] border border-white/50 bg-transparent shadow-[0_32px_80px_-30px_rgba(20,34,99,0.45)]'>
          <picture>
            <source media='(min-width: 768px)' srcSet={EduDeskHero} />
            <img
              src={EduMobHero}
              alt='EduFund education loans partner hero'
              className='h-full w-full object-cover'
            />
          </picture>
        </Card>
      </div>
    </section>
  );
}
