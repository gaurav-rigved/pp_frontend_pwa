import { Button } from '@/components/ui/button';
import { SectionShell } from './SectionShell';
import WhatsappIcon from '@/assets/images/profile/whatsapp_icon.png';
export function RmDetailsSection() {
  return (
    <SectionShell title='RM details' defaultOpen>
      <div className='grid grid-cols-1 gap-6 sm:grid-cols-2'>
        {/* Row 1: Name | Mobile */}
        <div className='text-sm'>
          <div className='block sm:grid sm:grid-cols-[144px,1fr] sm:gap-2'>
            <span className='block text-[12px] font-medium text-slate-500'>Name:</span>
            <span className='mt-1 block text-[13px] font-bold text-slate-700 leading-5 break-words sm:mt-0'>
              Rahul Mahajan
            </span>
          </div>
        </div>
        <div className='text-sm'>
          <div className='block sm:grid sm:grid-cols-[144px,1fr] sm:gap-2'>
            <span className='block text-[12px] font-medium text-slate-500'>Mobile number:</span>
            <span className='mt-1 block text-[13px] font-bold text-slate-700 leading-5 break-words sm:mt-0'>
              9830567483
            </span>
          </div>
        </div>

        {/* Row 2: Email | (empty) */}
        <div className='text-sm'>
          <div className='block sm:grid sm:grid-cols-[144px,1fr] sm:gap-2'>
            <span className='block text-[12px] font-medium text-slate-500'>Email ID:</span>
            <span className='mt-1 block text-[13px] font-bold text-slate-700 leading-5 break-words sm:mt-0'>
              rahulmahajan@gmail.com
            </span>
          </div>
        </div>
      </div>
      {/* Below grid: Connect on WhatsApp */}
      <div className='mt-3 text-sm'>
        <Button
          size='sm'
          variant='outline'
          className='h-8 border-blue-500 text-blue-600 hover:bg-blue-50'
        >
          Connect on
          <span className='ml-2 inline-flex items-center justify-center rounded-full bg-white p-[2px] shadow-sm'>
            <img src={WhatsappIcon} alt='Whatsapp' className='size-5' />
          </span>
        </Button>
      </div>
    </SectionShell>
  );
}
