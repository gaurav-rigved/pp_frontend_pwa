import { useState } from 'react';
import { Button } from '@/components/ui/button';
import CommonList, { type CommonListItem } from '@/components/CommonList';
import CommonPagination from '@/components/CommonPagination';
import { Download } from 'lucide-react';
import { MonthRangePicker, type MonthYear } from '@/components/ui/month-range-picker';

const mockItems: CommonListItem[] = [
  {
    id: 'jul-2025',
    title: 'July 2025',
    fields: [
      { label: 'Gross payout:', value: '₹1,000' },
      { label: 'GST:', value: '₹180' },
      { label: 'TDS:', value: '₹20' },
      { label: 'Net payout:', value: '₹1,160' },
    ],
  },
  {
    id: 'jun-2025',
    title: 'June 2025',
    fields: [
      { label: 'Gross payout:', value: '₹1,000' },
      { label: 'GST:', value: '₹180' },
      { label: 'TDS:', value: '₹20' },
      { label: 'Net payout:', value: '₹1,160' },
    ],
  },
  {
    id: 'may-2025',
    title: 'May 2025',
    fields: [
      { label: 'Gross payout:', value: '₹1,000' },
      { label: 'GST:', value: '₹180' },
      { label: 'TDS:', value: '₹20' },
      { label: 'Net payout:', value: '₹1,160' },
    ],
  },
  {
    id: 'apr-2025',
    title: 'April 2025',
    fields: [
      { label: 'Gross payout:', value: '₹1,000' },
      { label: 'GST:', value: '₹180' },
      { label: 'TDS:', value: '₹20' },
      { label: 'Net payout:', value: '₹1,160' },
    ],
  },
  {
    id: 'mar-2025',
    title: 'March 2025',
    fields: [
      { label: 'Gross payout:', value: '₹1,000' },
      { label: 'GST:', value: '₹180' },
      { label: 'TDS:', value: '₹20' },
      { label: 'Net payout:', value: '₹1,160' },
    ],
  },
  {
    id: 'feb-2025',
    title: 'February 2025',
    fields: [
      { label: 'Gross payout:', value: '₹1,000' },
      { label: 'GST:', value: '₹180' },
      { label: 'TDS:', value: '₹20' },
      { label: 'Net payout:', value: '₹1,160' },
    ],
  },
];

export default function PayoutPage() {
  const [from, setFrom] = useState<MonthYear | null>(null);
  const [to, setTo] = useState<MonthYear | null>(null);
  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];

  const monthIndex = (v: MonthYear) => v.year * 12 + v.month;
  return (
    <div className='mx-auto w-full max-w-screen-2xl p-4 sm:p-6'>
      <div className='border border-gray-200 rounded-lg bg-white'>
        <div className='p-4 sm:p-5 border-b border-gray-200'>
          <div className='flex items-center justify-between mb-4'>
            <h2 className='text-base font-medium text-gray-900'>Monthly earning payout</h2>
            <div className='flex items-center gap-2'>
              <MonthRangePicker
                from={from}
                to={to}
                onApply={(f, t) => {
                  setFrom(f);
                  setTo(t);
                }}
              />
              <Button variant='outline' size='sm' className='h-8'>
                <Download className='h-4 w-4' />
              </Button>
            </div>
          </div>
          {/* Month display bar */}
        </div>

        <div className='p-4 sm:p-5'>
          <CommonList
            items={mockItems.filter(i => {
              if (!from || !to) return true;
              const [label, yearStr] = i.title.split(' ');
              const mIdx = months.findIndex(m => m.startsWith(label));
              const y = parseInt(yearStr, 10);
              const idx = y * 12 + mIdx;
              return idx >= monthIndex(from) && idx <= monthIndex(to);
            })}
            columns={4}
          />
          <div className='mt-4'>
            <CommonPagination
              currentPage={3}
              totalPages={99}
              itemsPerPage={5}
              onPageChange={() => {}}
              onItemsPerPageChange={() => {}}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
