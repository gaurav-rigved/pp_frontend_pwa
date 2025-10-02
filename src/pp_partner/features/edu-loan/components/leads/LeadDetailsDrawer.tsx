import React from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { Phone, Mail, MapPin } from 'lucide-react';

type StatusVariant = 'warning' | 'info' | 'destructive' | 'success';

interface LeadInfo {
  name: string;
  phone: string;
  email: string;
  city: string;
  status: string;
}

interface LeadDetailsDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lead: LeadInfo | null;
  statusVariant?: StatusVariant;
}

export default function LeadDetailsDrawer({
  open,
  onOpenChange,
  lead,
  statusVariant = 'warning',
}: LeadDetailsDrawerProps): React.ReactElement {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side='right' className='w-full sm:w-[380px]'>
        {lead && (
          <div className='space-y-4'>
            <SheetHeader>
              <SheetTitle>{lead.name}</SheetTitle>
            </SheetHeader>

            <div className='rounded-md border border-amber-100 bg-amber-50 p-3 text-sm'>
              <div className='space-y-2'>
                <div className='flex items-center gap-2'>
                  <Phone className='h-4 w-4 text-amber-600' />
                  <span>{lead.phone}</span>
                </div>
                <div className='flex items-center gap-2'>
                  <Mail className='h-4 w-4 text-amber-600' />
                  <span className='truncate'>{lead.email}</span>
                </div>
                <div className='flex items-center gap-2'>
                  <MapPin className='h-4 w-4 text-amber-600' />
                  <span>{lead.city}</span>
                </div>
              </div>
            </div>

            <div className='rounded-xl border border-gray-200 p-4 bg-white'>
              <div className='mb-3 flex items-center justify-between'>
                <h3 className='text-base font-semibold text-gray-900'>Loan disbursement details</h3>
                <Badge
                  className={`${
                    statusVariant === 'warning'
                      ? 'bg-orange-100 text-orange-800'
                      : statusVariant === 'info'
                        ? 'bg-sky-100 text-sky-800'
                        : statusVariant === 'destructive'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-green-100 text-green-800'
                  }`}
                >
                  {lead.status}
                </Badge>
              </div>

              <ul className='space-y-6'>
                {[
                  'Lead Submission Date',
                  'Lead Login Date',
                  'Loan Sanction Date',
                  'Disbursement Date – 1st Tranche',
                  'Disbursement Date – 2nd Tranche',
                ].map((label, idx, arr) => (
                  <li key={idx} className='relative pl-8'>
                    <span className='absolute left-0 top-1.5 h-3 w-3 rounded-full bg-fuchsia-500'></span>
                    {idx !== arr.length - 1 && (
                      <span className='absolute left-1.5 top-5 bottom-[-22px] w-px bg-gray-200'></span>
                    )}
                    <div className='text-sm font-semibold text-gray-900'>{label}</div>
                    <div className='text-xs text-gray-500'>1 Aug 25</div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
