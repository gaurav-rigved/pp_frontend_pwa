import { Badge } from '@/components/ui/badge';
import { AddNomineeDialog } from './AddNomineeDialog';
import { SectionShell } from './SectionShell';

export function NomineeDetailsSection() {
  return (
    <SectionShell
      title='Nominee details'
      defaultOpen={false}
      status={
        <Badge className='border border-orange-200 bg-orange-50 text-orange-700'>Pending</Badge>
      }
      action={<AddNomineeDialog />}
    >
      <p className='text-sm text-slate-600'>No nominee details added yet.</p>
    </SectionShell>
  );
}
