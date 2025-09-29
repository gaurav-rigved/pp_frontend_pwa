import { SectionShell } from './SectionShell';
import { DetailRow } from './DetailRow';

export function AuthorizedSignatorySection() {
  return (
    <SectionShell title='Authorised signatory details' defaultOpen>
      <div className='grid grid-cols-1 gap-6 sm:grid-cols-2'>
        <div className='text-sm'>
          <DetailRow label='Name:' value='Aniruddha rokade' />
        </div>
        <div className='text-sm'>
          <DetailRow label='Mobile number:' value='9934562367' />
        </div>
        <div className='text-sm sm:col-span-2'>
          <DetailRow label='Email ID:' value='aniruddha789@gmail.com' />
        </div>
      </div>
    </SectionShell>
  );
}
