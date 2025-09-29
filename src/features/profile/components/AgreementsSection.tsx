import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import { SectionShell } from './SectionShell';

export function AgreementsSection() {
  const items: { id: number; label: string; href?: string; downloadable?: boolean }[] = [
    { id: 1, label: 'Education loans agreement', href: '#', downloadable: true },
    { id: 2, label: 'Platform agreement', href: '#', downloadable: true },
    { id: 3, label: 'T&C and Privacy policy', href: '#' },
    { id: 4, label: 'Disclaimer', href: '#' },
  ];

  return (
    <SectionShell title='Agreements' defaultOpen>
      <div className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
        {items.map(i => (
          <AgreementRow
            key={i.id}
            index={i.id}
            label={i.label}
            href={i.href}
            downloadable={i.downloadable}
          />
        ))}
      </div>
    </SectionShell>
  );
}

function AgreementRow({
  index,
  label,
  href,
  downloadable,
}: {
  index: number;
  label: string;
  href?: string;
  downloadable?: boolean;
}) {
  return (
    <div className='flex items-center justify-between px-3 py-2'>
      <div className='flex items-center gap-3'>
        <span className='inline-flex size-6 items-center justify-center rounded-full bg-[var(--ef-card)] text-[12px] font-medium text-[var(--ef-secondary)]'>
          {index}
        </span>
        {href ? (
          <Link to={href} className='text-sm font-medium text-blue-600 hover:underline'>
            {label}
          </Link>
        ) : (
          <span className='text-sm font-medium'>{label}</span>
        )}
      </div>
      {downloadable ? (
        <Button
          variant='outline'
          size='icon'
          className='size-8 rounded-md border-slate-200 text-[var(--ef-secondary)]'
        >
          <Download className='size-4' />
        </Button>
      ) : null}
    </div>
  );
}
