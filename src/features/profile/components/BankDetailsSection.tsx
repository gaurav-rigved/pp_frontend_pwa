import { Badge } from '@/components/ui/badge';
import { AddBankDialog } from './AddBankDialog';
import { SectionShell } from './SectionShell';

export function BankDetailsSection() {
  return (
    <SectionShell
      title='Bank details'
      defaultOpen={false}
      status={
        <Badge className='border border-orange-200 bg-orange-50 text-orange-700'>Pending</Badge>
      }
      action={<AddBankDialog />}
    >
      <p className='text-sm text-slate-600'>No bank details added yet.</p>
    </SectionShell>
  );
}
