import React, { useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import CommonList, { type CommonListItem } from '@/components/CommonList';
import CommonPagination from '@/components/CommonPagination';
import { Filter, Plus, Download, Search, X } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from '@/components/ui/sheet';
import { Checkbox } from '@/components/ui/checkbox';
import { MonthRangePicker, type MonthYear } from '@/components/ui/month-range-picker';
//

type Tx = {
  id: string;
  client: string;
  date: string; // ISO
  fundName: string;
  orderId: string;
  orderType: 'Purchase' | 'Redeem' | 'Switch' | 'SIP' | 'SWP';
  amount: number;
  source: 'Client' | 'Advisor';
  paymentStatus: 'Completed' | 'Pending' | 'Failed';
  orderStatus: 'Executed' | 'Placed' | 'Rejected' | 'Under process';
};

const MOCK: Tx[] = [
  {
    id: '1',
    client: 'Arun Pandit',
    date: '2025-06-20',
    fundName: 'Nippon India Small Cap Fund Regular Growth',
    orderId: 'ORD-202501',
    orderType: 'SIP',
    amount: 50000,
    source: 'Client',
    paymentStatus: 'Completed',
    orderStatus: 'Executed',
  },
  {
    id: '2',
    client: 'Yash Gupta',
    date: '2025-06-18',
    fundName: 'Quant Small Cap Fund Regular Growth',
    orderId: 'ORD-202501',
    orderType: 'Redeem',
    amount: 50000,
    source: 'Client',
    paymentStatus: 'Pending',
    orderStatus: 'Placed',
  },
  {
    id: '3',
    client: 'Vikash Patel',
    date: '2025-06-15',
    fundName: 'Motilal Oswal Midcap Fund Regular Growth',
    orderId: 'ORD-202501',
    orderType: 'Switch',
    amount: 50000,
    source: 'Client',
    paymentStatus: 'Completed',
    orderStatus: 'Under process',
  },
  {
    id: '4',
    client: 'Tejas Singh',
    date: '2025-06-20',
    fundName: 'Nippon India Small Cap Fund Regular Growth',
    orderId: 'ORD-202501',
    orderType: 'Purchase',
    amount: 50000,
    source: 'Client',
    paymentStatus: 'Failed',
    orderStatus: 'Rejected',
  },
  {
    id: '5',
    client: 'Aman Gupta',
    date: '2025-06-20',
    fundName: 'Nippon India Small Cap Fund Regular Growth',
    orderId: 'ORD-202501',
    orderType: 'SWP',
    amount: 50000,
    source: 'Client',
    paymentStatus: 'Failed',
    orderStatus: 'Rejected',
  },
  {
    id: '6',
    client: 'Sayali Athane',
    date: '2025-06-15',
    fundName: 'Motilal Oswal Midcap Fund Regular Growth',
    orderId: 'ORD-202501',
    orderType: 'Switch',
    amount: 50000,
    source: 'Client',
    paymentStatus: 'Completed',
    orderStatus: 'Under process',
  },
];

function formatCurrency(amount: number): string {
  return amount.toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  });
}

const statusToBadge: Record<
  Tx['orderStatus'],
  { text: string; variant: 'success' | 'warning' | 'destructive' | 'secondary' }
> = {
  Executed: { text: 'Executed', variant: 'success' },
  Placed: { text: 'Placed', variant: 'secondary' },
  'Under process': { text: 'Under process', variant: 'warning' },
  Rejected: { text: 'Rejected', variant: 'destructive' },
};

export default function TransactionsPage(): React.ReactElement {
  const [query, setQuery] = useState<string>('');
  const [page, setPage] = useState<number>(3);
  const [perPage, setPerPage] = useState<number>(5);
  const [from, setFrom] = useState<MonthYear | null>(null);
  const [to, setTo] = useState<MonthYear | null>(null);
  const [selectedTypes, setSelectedTypes] = useState<Tx['orderType'][]>([]);
  const [selectedPayment, setSelectedPayment] = useState<Tx['paymentStatus'][]>([]);
  const [selectedOrderStatus, setSelectedOrderStatus] = useState<Tx['orderStatus'][]>([]);
  const [selectedSource, setSelectedSource] = useState<Tx['source'][]>([]);
  const [sortKey, setSortKey] = useState<'date' | 'amount'>('date');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [isFiltersOpen, setIsFiltersOpen] = useState<boolean>(false);

  const monthIndex = (v: MonthYear) => v.year * 12 + v.month;
  const indexFromISO = (iso: string) => {
    const d = new Date(iso);
    return d.getFullYear() * 12 + d.getMonth();
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MOCK.filter(t => {
      const matchesText =
        !q ||
        t.client.toLowerCase().includes(q) ||
        t.fundName.toLowerCase().includes(q) ||
        t.orderId.toLowerCase().includes(q) ||
        t.orderType.toLowerCase().includes(q);
      const matchesType = selectedTypes.length === 0 || selectedTypes.includes(t.orderType);
      const matchesPayment =
        selectedPayment.length === 0 || selectedPayment.includes(t.paymentStatus);
      const matchesOrderStatus =
        selectedOrderStatus.length === 0 || selectedOrderStatus.includes(t.orderStatus);
      const matchesSource = selectedSource.length === 0 || selectedSource.includes(t.source);
      let matchesRange = true;
      if (from && to) {
        const idx = indexFromISO(t.date);
        matchesRange = idx >= monthIndex(from) && idx <= monthIndex(to);
      }
      return (
        matchesText &&
        matchesType &&
        matchesPayment &&
        matchesOrderStatus &&
        matchesSource &&
        matchesRange
      );
    }).sort((a, b) => {
      if (sortKey === 'date') {
        const aIdx = new Date(a.date).getTime();
        const bIdx = new Date(b.date).getTime();
        return sortDir === 'asc' ? aIdx - bIdx : bIdx - aIdx;
      }
      const aAmt = a.amount;
      const bAmt = b.amount;
      return sortDir === 'asc' ? aAmt - bAmt : bAmt - aAmt;
    });
  }, [
    query,
    selectedTypes,
    selectedPayment,
    selectedOrderStatus,
    selectedSource,
    sortKey,
    sortDir,
    from,
    to,
  ]);

  const start = (page - 1) * perPage;
  const paged = filtered.slice(start, start + perPage);
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));

  const items: CommonListItem[] = paged.map(t => ({
    id: t.id,
    title: t.client,
    fields: [
      {
        label: 'Date:',
        value: new Date(t.date).toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: '2-digit',
        }),
      },
      { label: 'Fund name:', value: t.fundName },
      { label: 'Order ID:', value: t.orderId },
      { label: 'Order type:', value: t.orderType },
      { label: 'Amount:', value: formatCurrency(t.amount) },
      { label: 'Source:', value: t.source },
      { label: 'Payment status:', value: t.paymentStatus },
      {
        label: 'Order status:',
        value: statusToBadge[t.orderStatus].text,
        badgeVariant: statusToBadge[t.orderStatus].variant,
      },
    ],
  }));

  React.useEffect(() => {
    setPage(1);
  }, [query, perPage]);

  const toggleType = (type: Tx['orderType']) => {
    setSelectedTypes(prev =>
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };
  const togglePayment = (p: Tx['paymentStatus']) => {
    setSelectedPayment(prev => (prev.includes(p) ? prev.filter(v => v !== p) : [...prev, p]));
  };
  const toggleOrderStatus = (s: Tx['orderStatus']) => {
    setSelectedOrderStatus(prev => (prev.includes(s) ? prev.filter(v => v !== s) : [...prev, s]));
  };
  const toggleSource = (s: Tx['source']) => {
    setSelectedSource(prev => (prev.includes(s) ? prev.filter(v => v !== s) : [...prev, s]));
  };

  const handleResetFilters = () => {
    setSelectedTypes([]);
    setSelectedPayment([]);
    setSelectedOrderStatus([]);
    setSelectedSource([]);
    setSortKey('date');
    setSortDir('desc');
  };

  return (
    <div className='mx-auto w-full max-w-screen-2xl p-4 sm:p-6'>
      <div className='border border-gray-200 rounded-lg bg-white'>
        <div className='flex items-center justify-between p-4 sm:p-5'>
          <h2 className='text-base font-medium text-gray-900'>Transactions</h2>
          <div className='flex items-center gap-2'>
            <Button size='sm' className='h-8'>
              <Plus className='h-4 w-4 mr-2' />
              Create a proposal
            </Button>
          </div>
        </div>

        <div className='px-4 sm:px-5 pb-2'>
          <div className='flex items-center gap-3'>
            <div className='relative flex-1'>
              <Search className='absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500' />
              <Input
                placeholder='Search'
                className='pl-9 h-[38px]'
                value={query}
                onChange={e => setQuery(e.target.value)}
              />
            </div>
            <div className='flex items-center gap-2'>
              <MonthRangePicker
                from={from}
                to={to}
                onApply={(f, t) => {
                  setFrom(f);
                  setTo(t);
                }}
              />
              <Sheet open={isFiltersOpen} onOpenChange={setIsFiltersOpen}>
                <SheetTrigger asChild>
                  <Button variant='outline' size='sm' className='h-9'>
                    <Filter className='h-4 w-4 mr-2' />
                    Sort/Filters
                  </Button>
                </SheetTrigger>
                <SheetContent side='right' className='w-full sm:max-w-md'>
                  <SheetHeader>
                    <SheetTitle>Sort/Filters</SheetTitle>
                  </SheetHeader>
                  <div className='flex-1 overflow-y-auto px-4 pb-4 space-y-6'>
                    <div className='space-y-3'>
                      <h3 className='text-sm font-medium text-gray-900'>Order type</h3>
                      <div className='grid grid-cols-2 gap-2'>
                        {(['Purchase', 'Redeem', 'Switch', 'SIP', 'SWP'] as Tx['orderType'][]).map(
                          type => (
                            <label
                              key={type}
                              className='flex items-center gap-2 text-sm text-gray-800'
                            >
                              <Checkbox
                                checked={selectedTypes.includes(type)}
                                onCheckedChange={() => toggleType(type)}
                              />
                              <span>{type}</span>
                            </label>
                          )
                        )}
                      </div>
                    </div>

                    <div className='space-y-3'>
                      <h3 className='text-sm font-medium text-gray-900'>Payment status</h3>
                      <div className='grid grid-cols-2 gap-2'>
                        {(['Completed', 'Pending', 'Failed'] as Tx['paymentStatus'][]).map(ps => (
                          <label key={ps} className='flex items-center gap-2 text-sm text-gray-800'>
                            <Checkbox
                              checked={selectedPayment.includes(ps)}
                              onCheckedChange={() => togglePayment(ps)}
                            />
                            <span>{ps}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className='space-y-3'>
                      <h3 className='text-sm font-medium text-gray-900'>Order status</h3>
                      <div className='grid grid-cols-2 gap-2'>
                        {(
                          ['Executed', 'Placed', 'Under process', 'Rejected'] as Tx['orderStatus'][]
                        ).map(os => (
                          <label key={os} className='flex items-center gap-2 text-sm text-gray-800'>
                            <Checkbox
                              checked={selectedOrderStatus.includes(os)}
                              onCheckedChange={() => toggleOrderStatus(os)}
                            />
                            <span>{os}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className='space-y-3'>
                      <h3 className='text-sm font-medium text-gray-900'>Source</h3>
                      <div className='grid grid-cols-2 gap-2'>
                        {(['Client', 'Advisor'] as Tx['source'][]).map(s => (
                          <label key={s} className='flex items-center gap-2 text-sm text-gray-800'>
                            <Checkbox
                              checked={selectedSource.includes(s)}
                              onCheckedChange={() => toggleSource(s)}
                            />
                            <span>{s}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className='space-y-3'>
                      <h3 className='text-sm font-medium text-gray-900'>Sort by</h3>
                      <div className='space-y-2'>
                        <div className='flex items-center justify-between'>
                          <span className='text-sm text-gray-700'>Key</span>
                          <div className='flex gap-2'>
                            <Button
                              variant={sortKey === 'date' ? 'default' : 'outline'}
                              size='sm'
                              className='h-7'
                              onClick={() => setSortKey('date')}
                            >
                              Date
                            </Button>
                            <Button
                              variant={sortKey === 'amount' ? 'default' : 'outline'}
                              size='sm'
                              className='h-7'
                              onClick={() => setSortKey('amount')}
                            >
                              Amount
                            </Button>
                          </div>
                        </div>
                        <div className='flex items-center justify-between'>
                          <span className='text-sm text-gray-700'>Direction</span>
                          <div className='flex gap-2'>
                            <Button
                              variant={sortDir === 'asc' ? 'default' : 'outline'}
                              size='sm'
                              className='h-7'
                              onClick={() => setSortDir('asc')}
                            >
                              Asc
                            </Button>
                            <Button
                              variant={sortDir === 'desc' ? 'default' : 'outline'}
                              size='sm'
                              className='h-7'
                              onClick={() => setSortDir('desc')}
                            >
                              Desc
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <SheetFooter className='gap-3 sm:flex-row sm:justify-end'>
                    <Button
                      variant='outline'
                      onClick={handleResetFilters}
                      className='border-blue-600 text-blue-600 hover:bg-blue-50'
                    >
                      Reset all
                    </Button>
                    <Button
                      onClick={() => setIsFiltersOpen(false)}
                      className='bg-blue-600 text-white hover:bg-blue-700'
                    >
                      Apply now
                    </Button>
                  </SheetFooter>
                </SheetContent>
              </Sheet>
              <Button variant='outline' size='sm' className='h-9'>
                <Download className='h-4 w-4' />
              </Button>
            </div>
          </div>
        </div>

        {/* Active filter chips */}
        {[
          selectedTypes.length,
          selectedPayment.length,
          selectedOrderStatus.length,
          selectedSource.length,
        ].some(v => v > 0) && (
          <div className='px-4 sm:px-5 pb-2'>
            <div className='flex flex-wrap gap-2'>
              {selectedTypes.map(type => (
                <span
                  key={type}
                  className='inline-flex items-center gap-1 rounded-full bg-blue-50 text-blue-700 text-xs px-2 py-1 border border-blue-200'
                >
                  <span className='font-medium'>Filter name:</span> {type}
                  <button
                    aria-label={`remove ${type}`}
                    onClick={() => toggleType(type)}
                    className='ml-1 rounded-full hover:bg-blue-100 p-0.5'
                  >
                    <X className='h-3.5 w-3.5' />
                  </button>
                </span>
              ))}
              {selectedPayment.map(ps => (
                <span
                  key={ps}
                  className='inline-flex items-center gap-1 rounded-full bg-blue-50 text-blue-700 text-xs px-2 py-1 border border-blue-200'
                >
                  <span className='font-medium'>Payment:</span> {ps}
                  <button
                    aria-label={`remove ${ps}`}
                    onClick={() => togglePayment(ps)}
                    className='ml-1 rounded-full hover:bg-blue-100 p-0.5'
                  >
                    <X className='h-3.5 w-3.5' />
                  </button>
                </span>
              ))}
              {selectedOrderStatus.map(os => (
                <span
                  key={os}
                  className='inline-flex items-center gap-1 rounded-full bg-blue-50 text-blue-700 text-xs px-2 py-1 border border-blue-200'
                >
                  <span className='font-medium'>Order:</span> {os}
                  <button
                    aria-label={`remove ${os}`}
                    onClick={() => toggleOrderStatus(os)}
                    className='ml-1 rounded-full hover:bg-blue-100 p-0.5'
                  >
                    <X className='h-3.5 w-3.5' />
                  </button>
                </span>
              ))}
              {selectedSource.map(s => (
                <span
                  key={s}
                  className='inline-flex items-center gap-1 rounded-full bg-blue-50 text-blue-700 text-xs px-2 py-1 border border-blue-200'
                >
                  <span className='font-medium'>Source:</span> {s}
                  <button
                    aria-label={`remove ${s}`}
                    onClick={() => toggleSource(s)}
                    className='ml-1 rounded-full hover:bg-blue-100 p-0.5'
                  >
                    <X className='h-3.5 w-3.5' />
                  </button>
                </span>
              ))}
              <span className='inline-flex items-center gap-1 rounded-full bg-gray-50 text-gray-700 text-xs px-2 py-1 border border-gray-200'>
                <span className='font-medium'>Sort:</span> {sortKey} {sortDir === 'asc' ? '↑' : '↓'}
              </span>
            </div>
          </div>
        )}

        <div className='p-4 sm:p-5 pt-0'>
          <CommonList items={items} columns={8} />
          <div className='mt-4'>
            <CommonPagination
              currentPage={page}
              totalPages={totalPages}
              itemsPerPage={perPage}
              onPageChange={setPage}
              onItemsPerPageChange={setPerPage}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
