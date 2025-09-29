import { SectionShell } from './SectionShell';
import { DetailRow } from './DetailRow';

export function ArnDetailsSection() {
  return (
    <SectionShell title='ARN details' defaultOpen={false}>
      <div className='grid grid-cols-2 gap-4 sm:gap-6'>
        <div className='space-y-3 text-sm'>
          <DetailRow label='ARN number:' value='234577' />
          <DetailRow label='Expiry date:' value='04 Jan 26' />
        </div>
        <div className='space-y-3 text-sm'>
          <DetailRow label='Issue Date:' value='04 Nov 23' />
        </div>
      </div>
    </SectionShell>
  );
}
