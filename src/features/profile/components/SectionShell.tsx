import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { ChevronDown } from 'lucide-react';

interface SectionShellProps {
  title: string;
  status?: React.ReactNode; // e.g., Pending badge
  action?: React.ReactNode; // e.g., Add button
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export function SectionShell({
  title,
  status,
  action,
  children,
  defaultOpen = true,
}: SectionShellProps) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <Card className='border-[var(--ef-card)] bg-white'>
      <Collapsible open={open} onOpenChange={setOpen}>
        <CardHeader className='p-0'>
          <CollapsibleTrigger asChild>
            <div className='flex items-center justify-between gap-2 px-3 py-3 sm:px-5 cursor-pointer hover:bg-gray-50 transition-colors'>
              <div className='min-w-0'>
                <p className='truncate text-sm font-semibold text-black'>{title}</p>
                {status ? <div className='mt-1 flex sm:hidden'>{status}</div> : null}
              </div>
              <div className='flex shrink-0 items-center gap-2 whitespace-nowrap'>
                {status ? <div className='hidden sm:block'>{status}</div> : null}
                {action}
                <Button
                  variant='outline'
                  size='icon'
                  aria-label={open ? 'Collapse' : 'Expand'}
                  className='size-8 rounded-md border-slate-200 text-[var(--ef-secondary)] hover:bg-blue-50'
                >
                  <ChevronDown
                    className={`transition-transform ${open ? 'rotate-180' : 'rotate-0'}`}
                  />
                </Button>
              </div>
            </div>
          </CollapsibleTrigger>
        </CardHeader>
        <CollapsibleContent>
          <CardContent className='border-t border-[var(--ef-card)] p-4 sm:p-5'>
            {children}
          </CardContent>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
}
