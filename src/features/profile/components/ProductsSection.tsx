import { SectionShell } from './SectionShell';

export function ProductsSection() {
  return (
    <SectionShell title='Products' defaultOpen={false}>
      <p className='text-sm text-slate-600'>No products linked yet.</p>
    </SectionShell>
  );
}
