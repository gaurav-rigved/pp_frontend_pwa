import React from 'react';
import { Button } from '@/components/ui/button';
import CommonList, { type CommonListItem } from '@/components/CommonList';
import CommonPagination from '@/components/CommonPagination';
import { Download } from 'lucide-react';
import { MonthRangePicker, type MonthYear } from '@/components/ui/month-range-picker';

interface PayoutData {
  id: string;
  month: string;
  grossPayout: number;
  gst: number;
  tds: number;
  netPayout: number;
}

export default function PayoutsPage(): React.ReactElement {
  const [currentPage, setCurrentPage] = React.useState(1);
  const [itemsPerPage, setItemsPerPage] = React.useState(5);
  const [from, setFrom] = React.useState<MonthYear | null>(null);
  const [to, setTo] = React.useState<MonthYear | null>(null);

  const payoutData: PayoutData[] = [
    { id: '1', month: 'July 2025', grossPayout: 1000, gst: 180, tds: 20, netPayout: 1160 },
    { id: '2', month: 'June 2025', grossPayout: 1000, gst: 180, tds: 20, netPayout: 1160 },
    { id: '3', month: 'May 2025', grossPayout: 1000, gst: 180, tds: 20, netPayout: 1160 },
    { id: '4', month: 'April 2025', grossPayout: 1000, gst: 180, tds: 20, netPayout: 1160 },
    { id: '5', month: 'March 2025', grossPayout: 1000, gst: 180, tds: 20, netPayout: 1160 },
    { id: '6', month: 'February 2025', grossPayout: 1000, gst: 180, tds: 20, netPayout: 1160 },
    { id: '7', month: 'January 2025', grossPayout: 1000, gst: 180, tds: 20, netPayout: 1160 },
    { id: '8', month: 'December 2024', grossPayout: 1000, gst: 180, tds: 20, netPayout: 1160 },
    { id: '9', month: 'November 2024', grossPayout: 1000, gst: 180, tds: 20, netPayout: 1160 },
    { id: '10', month: 'October 2024', grossPayout: 1000, gst: 180, tds: 20, netPayout: 1160 },
  ];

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
  const indexFromLabel = (label: string) => {
    const [mon, yearStr] = label.split(' ');
    const mIdx = months.findIndex(m => m.startsWith(mon));
    const y = parseInt(yearStr, 10);
    return y * 12 + mIdx;
  };

  const filteredData =
    from && to
      ? payoutData.filter(item => {
          const idx = indexFromLabel(item.month);
          return idx >= monthIndex(from) && idx <= monthIndex(to);
        })
      : payoutData;

  const totalPages = Math.max(1, Math.ceil(filteredData.length / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const pagedData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  const listItems: CommonListItem[] = pagedData.map(payout => ({
    id: payout.id,
    title: payout.month,
    fields: [
      { label: 'Gross payout:', value: `₹${payout.grossPayout.toLocaleString()}` },
      { label: 'GST:', value: `₹${payout.gst.toLocaleString()}` },
      { label: 'TDS:', value: `₹${payout.tds.toLocaleString()}` },
      { label: 'Net payout:', value: `₹${payout.netPayout.toLocaleString()}` },
    ],
  }));

  // options no longer needed with range picker

  // Reset to page 1 when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [from, to]);

  return (
    <div className='mx-auto w-full max-w-screen-2xl p-4 sm:p-6'>
      {/* Single section with title, filters, and list */}
      <div className='rounded-lg border border-gray-200 bg-white p-4'>
        {/* Header with title and controls */}
        <div className='mb-4 flex items-center justify-between'>
          <h1 className='text-lg font-semibold text-slate-900'>Monthly earning payout</h1>
          <div className='flex items-center gap-3'>
            <MonthRangePicker
              from={from}
              to={to}
              onApply={(f, t) => {
                setFrom(f);
                setTo(t);
              }}
            />
            <Button variant='outline' size='sm'>
              <Download className='h-4 w-4' />
            </Button>
          </div>
        </div>

        {/* Payout List */}
        <CommonList items={listItems} columns={4} />

        <div className='mt-4'>
          <CommonPagination
            currentPage={currentPage}
            totalPages={totalPages}
            itemsPerPage={itemsPerPage}
            onPageChange={setCurrentPage}
            onItemsPerPageChange={setItemsPerPage}
          />
        </div>
      </div>
    </div>
  );
}
