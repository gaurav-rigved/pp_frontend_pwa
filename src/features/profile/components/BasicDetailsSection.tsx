import { SectionShell } from './SectionShell';
import { DetailRow } from './DetailRow';

export function BasicDetailsSection() {
  return (
    <SectionShell title='Basic details' defaultOpen>
      <div className='grid grid-cols-2 gap-4 sm:grid-cols-2 sm:gap-6'>
        <div className='space-y-3 text-sm'>
          <DetailRow label='Mobile number:' value='8830567483' />
          <DetailRow label='Gender:' value='Male' />
        </div>
        <div className='space-y-3 text-sm'>
          <DetailRow label='Email ID:' value='yashgupta@gmail.com' />
          <DetailRow label='DOB:' value='04 Aug 99' />
        </div>
        <div className='space-y-3 text-sm'>
          <DetailRow
            label='Address:'
            value={
              'Sterling Tower–B Wing, 1st, 2nd & 3rd floor, Pan Card Club Rd, Baner, Pune, Maharashtra 411069'
            }
          />
        </div>
        <div className='space-y-3 text-sm'>
          <DetailRow label='Pincode:' value='411045' />
        </div>
        <div className='space-y-3 text-sm'>
          <DetailRow label='GSTIN:' value='27ABCDE1234F1Z5' />
        </div>
        <div className='space-y-3 text-sm'>
          <DetailRow label='Business name:' value='Aartha finance' />
        </div>
      </div>
    </SectionShell>
  );
}
