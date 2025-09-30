import React, { useMemo, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Download, Search, Wallet, Banknote } from 'lucide-react';
import CommonList, { type CommonListItem } from '@/components/CommonList';
import CommonPagination from '@/components/CommonPagination';
import { MonthRangePicker, type MonthYear } from '@/components/ui/month-range-picker';

type Transaction = {
  id: string;
  investorName: string;
  fundName: string;
  folioNumber: string;
  transactionAmount: number; // in INR
  transactionDate: string; // ISO string
  earning: number; // in INR
};

type ClientSummary = {
  id: string;
  name: string;
  totalEarning: number;
  paid: number;
  pending: number;
};

// Mock transactions to render the UI. Replace with API data when available.
const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: '1',
    investorName: 'Ajit Kadam',
    fundName: 'Nippon India Small Cap Fund Regular Growth',
    folioNumber: '8849567834',
    transactionAmount: 100000,
    transactionDate: '2025-06-25',
    earning: 980,
  },
  {
    id: '2',
    investorName: 'Aarav Sharma',
    fundName: 'Quant Small Cap Fund Regular Growth',
    folioNumber: '8849567835',
    transactionAmount: 1000000,
    transactionDate: '2025-06-25',
    earning: 580,
  },
  {
    id: '3',
    investorName: 'Anaya Gupta',
    fundName: 'Motilal Oswal Midcap Fund Regular Growth',
    folioNumber: '8849567836',
    transactionAmount: 300000,
    transactionDate: '2025-06-25',
    earning: 990,
  },
  {
    id: '4',
    investorName: 'Aisha Khan',
    fundName: 'HDFC Flexi Cap Fund Regular Growth',
    folioNumber: '8849567837',
    transactionAmount: 10000,
    transactionDate: '2025-06-25',
    earning: 580,
  },
  {
    id: '5',
    investorName: 'Devika Rao',
    fundName: 'SBI Contra Fund Regular Growth',
    folioNumber: '8849567838',
    transactionAmount: 100000,
    transactionDate: '2025-06-25',
    earning: 760,
  },
];

function formatCurrency(amount: number): string {
  return amount.toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  });
}

function monthKeyFromDate(dateISO: string): string {
  const d = new Date(dateISO);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`; // e.g., 2025-06
}

function formatMonthShort(yearMonth: string): string {
  // Input: YYYY-MM, Output: Mon'YY
  const [yearStr, monthStr] = yearMonth.split('-');
  const date = new Date(Number(yearStr), Number(monthStr) - 1, 1);
  const mon = date.toLocaleDateString('en-GB', { month: 'short' });
  const yr = String(date.getFullYear()).slice(-2);
  return `${mon}'${yr}`;
}

// kept earlier helper for month labels; no longer used as we switched to range picker

export default function EarningsPage(): React.ReactElement {
  const [query, setQuery] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [itemsPerPage, setItemsPerPage] = useState<number>(10);
  const [clientsQuery, setClientsQuery] = useState<string>('');
  const [clientsPage, setClientsPage] = useState<number>(1);
  const [clientsPerPage, setClientsPerPage] = useState<number>(10);
  const [from, setFrom] = useState<MonthYear | null>(null);
  const [to, setTo] = useState<MonthYear | null>(null);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return MOCK_TRANSACTIONS.filter(tx => {
      const matchesSearch =
        !normalized ||
        tx.investorName.toLowerCase().includes(normalized) ||
        tx.fundName.toLowerCase().includes(normalized) ||
        tx.folioNumber.toLowerCase().includes(normalized);
      // month range filter
      let matchesRange = true;
      if (from && to) {
        const d = new Date(tx.transactionDate);
        const idx = d.getFullYear() * 12 + d.getMonth();
        const fromIdx = from.year * 12 + from.month;
        const toIdx = to.year * 12 + to.month;
        matchesRange = idx >= fromIdx && idx <= toIdx;
      }
      return matchesSearch && matchesRange;
    });
  }, [query, from, to]);

  const paged = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filtered.slice(start, start + itemsPerPage);
  }, [filtered, currentPage, itemsPerPage]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / itemsPerPage));

  const totalEarningsAll = useMemo(
    () => MOCK_TRANSACTIONS.reduce((sum, t) => sum + t.earning, 0),
    []
  );
  // Metrics: use most recent months present in data
  const monthKeysDesc = useMemo(() => {
    const set = new Set(MOCK_TRANSACTIONS.map(t => monthKeyFromDate(t.transactionDate)));
    return Array.from(set).sort((a, b) => (a > b ? -1 : 1));
  }, []);

  const currentMonthKey = monthKeysDesc[0];
  const previousMonthKey = monthKeysDesc[1];

  const currentMonthLabel = currentMonthKey ? `${formatMonthShort(currentMonthKey)} earning` : '';
  const previousMonthLabel = previousMonthKey
    ? `${formatMonthShort(previousMonthKey)} earning`
    : '';

  const currentMonthEarnings = useMemo(() => {
    if (!currentMonthKey) return 0;
    return MOCK_TRANSACTIONS.filter(
      t => monthKeyFromDate(t.transactionDate) === currentMonthKey
    ).reduce((s, t) => s + t.earning, 0);
  }, [currentMonthKey]);

  const previousMonthEarnings = useMemo(() => {
    if (!previousMonthKey) return 0;
    return MOCK_TRANSACTIONS.filter(
      t => monthKeyFromDate(t.transactionDate) === previousMonthKey
    ).reduce((s, t) => s + t.earning, 0);
  }, [previousMonthKey]);

  function toListItems(rows: Transaction[]): CommonListItem[] {
    return rows.map(row => ({
      id: row.id,
      title: row.investorName,
      fields: [
        { label: 'Fund name:', value: row.fundName },
        { label: 'Folio number:', value: row.folioNumber },
        { label: 'Transaction amt:', value: formatCurrency(row.transactionAmount) },
        {
          label: 'Transaction date:',
          value: new Date(row.transactionDate).toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: '2-digit',
          }),
        },
        { label: 'Earning:', value: formatCurrency(row.earning) },
      ],
    }));
  }

  function handleDownloadCSV(): void {
    const headers = [
      'Investor Name',
      'Fund Name',
      'Folio Number',
      'Transaction Amount',
      'Transaction Date',
      'Earning',
    ];
    const lines = filtered.map(t => [
      t.investorName,
      t.fundName,
      t.folioNumber,
      t.transactionAmount.toString(),
      new Date(t.transactionDate).toISOString(),
      t.earning.toString(),
    ]);
    const csv = [headers, ...lines]
      .map(row => row.map(v => `"${String(v).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'earnings.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  // Keep pagination consistent when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [query, from, to, itemsPerPage]);

  // ---- Clients tab data ----
  const allClients: ClientSummary[] = useMemo(() => {
    // Aggregate earnings by investorName. Mock paid/pending split for UI.
    const map = new Map<string, { total: number; count: number }>();
    for (const t of MOCK_TRANSACTIONS) {
      const key = t.investorName;
      const cur = map.get(key) ?? { total: 0, count: 0 };
      cur.total += t.earning;
      cur.count += 1;
      map.set(key, cur);
    }
    const list: ClientSummary[] = [];
    let idx = 1;
    for (const [name, info] of map.entries()) {
      const paid = Math.round(info.total * 0.58);
      const pending = Math.max(0, info.total - paid);
      list.push({ id: String(idx++), name, totalEarning: info.total, paid, pending });
    }
    // Add some extra mock rows for pagination demo
    list.push(
      { id: String(idx++), name: 'Rahul Verma', totalEarning: 6730, paid: 3920, pending: 2810 },
      { id: String(idx++), name: 'Sneha Patil', totalEarning: 4520, paid: 3000, pending: 1520 },
      { id: String(idx++), name: 'Vikas Jain', totalEarning: 9810, paid: 6800, pending: 3010 },
      { id: String(idx++), name: 'Neha Kapoor', totalEarning: 7320, paid: 4100, pending: 3220 },
      { id: String(idx++), name: 'Ankit Singh', totalEarning: 5120, paid: 2400, pending: 2720 },
      { id: String(idx++), name: 'Pooja Sharma', totalEarning: 8210, paid: 5200, pending: 3010 },
      { id: String(idx++), name: 'Karan Mehta', totalEarning: 3900, paid: 2100, pending: 1800 }
    );
    return list;
  }, []);

  const filteredClients = useMemo(() => {
    const q = clientsQuery.trim().toLowerCase();
    return allClients.filter(c => !q || c.name.toLowerCase().includes(q));
  }, [allClients, clientsQuery]);

  const clientsPaged = useMemo(() => {
    const start = (clientsPage - 1) * clientsPerPage;
    return filteredClients.slice(start, start + clientsPerPage);
  }, [filteredClients, clientsPage, clientsPerPage]);

  const clientsTotalPages = Math.max(1, Math.ceil(filteredClients.length / clientsPerPage));

  function toClientListItems(rows: ClientSummary[]): CommonListItem[] {
    return rows.map(row => ({
      id: row.id,
      title: row.name,
      fields: [
        { label: 'Total earning:', value: formatCurrency(row.totalEarning) },
        { label: 'Paid:', value: formatCurrency(row.paid) },
        { label: 'Pending:', value: formatCurrency(row.pending) },
      ],
    }));
  }

  React.useEffect(() => {
    setClientsPage(1);
  }, [clientsQuery, clientsPerPage]);

  return (
    <div className='space-y-6 bg-white rounded-sm p-4 md:p-6'>
      {/* Metrics cards */}
      <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
        <Card className='bg-white rounded-sm h-[88px]'>
          <CardContent className='p-3 h-full'>
            <div className='flex items-start justify-between'>
              <div>
                <p className='text-xs text-gray-500'>Total earnings</p>
                <p className='text-2xl font-semibold mt-1 leading-none'>
                  {formatCurrency(totalEarningsAll)}
                </p>
              </div>
              <div className='h-8 w-8 rounded-full bg-emerald-50 flex items-center justify-center'>
                <Wallet className='h-4 w-4 text-emerald-600' />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className='bg-white rounded-sm h-[88px]'>
          <CardContent className='p-3 h-full'>
            <div className='flex items-start justify-between'>
              <div>
                <p className='text-xs text-gray-500'>{currentMonthLabel} earning</p>
                <p className='text-2xl font-semibold mt-1 leading-none'>
                  {formatCurrency(currentMonthEarnings)}
                </p>
              </div>
              <div className='h-8 w-8 rounded-full bg-emerald-50 flex items-center justify-center'>
                <Banknote className='h-4 w-4 text-emerald-600' />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className='bg-white rounded-sm h-[88px]'>
          <CardContent className='p-3 h-full'>
            <div className='flex items-start justify-between'>
              <div>
                <p className='text-xs text-gray-500'>{previousMonthLabel} earning</p>
                <p className='text-2xl font-semibold mt-1 leading-none'>
                  {formatCurrency(previousMonthEarnings)}
                </p>
              </div>
              <div className='h-8 w-8 rounded-full bg-emerald-50 flex items-center justify-center'>
                <Banknote className='h-4 w-4 text-emerald-600' />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Earnings list */}
      <Card className='bg-white rounded-sm'>
        <CardContent className='p-4 md:p-6'>
          <div className='flex items-center justify-between mb-4'>
            <h2 className='text-base font-semibold text-gray-900'>Earnings list</h2>
            <Button variant='ghost' size='sm' onClick={handleDownloadCSV}>
              <Download className='h-4 w-4' />
            </Button>
          </div>

          <Tabs defaultValue='transactions' className='w-full'>
            <TabsList className='w-full justify-start bg-transparent border-b border-gray-200 rounded-none p-0'>
              <div className='flex gap-8'>
                <TabsTrigger
                  value='transactions'
                  className='rounded-none bg-transparent text-gray-500 data-[state=active]:text-blue-600 data-[state=active]:shadow-none relative after:absolute after:left-0 after:-bottom-[1px] after:h-[2px] after:w-full after:scale-x-0 data-[state=active]:after:scale-x-100 after:bg-blue-600 after:transition-transform'
                >
                  Transactions
                </TabsTrigger>
                <TabsTrigger
                  value='clients'
                  className='rounded-none bg-transparent text-gray-500 data-[state=active]:text-blue-600 data-[state=active]:shadow-none relative after:absolute after:left-0 after:-bottom-[1px] after:h-[2px] after:w-full after:scale-x-0 data-[state=active]:after:scale-x-100 after:bg-blue-600 after:transition-transform'
                >
                  Clients
                </TabsTrigger>
              </div>
            </TabsList>

            <TabsContent value='transactions' className='mt-6'>
              <div className='flex flex-col md:flex-row md:items-center gap-3 mb-4'>
                <div className='relative md:flex-1'>
                  <Search className='absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500' />
                  <Input
                    placeholder='Search'
                    className='pl-9'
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
                </div>
              </div>

              <CommonList items={toListItems(paged)} />

              <div className='mt-4'>
                <CommonPagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  itemsPerPage={itemsPerPage}
                  onPageChange={setCurrentPage}
                  onItemsPerPageChange={setItemsPerPage}
                />
              </div>
            </TabsContent>

            <TabsContent value='clients' className='mt-6'>
              <div className='flex flex-col md:flex-row md:items-center gap-3 mb-4'>
                <div className='relative md:max-w-sm'>
                  <Search className='absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500' />
                  <Input
                    placeholder='Search'
                    className='pl-9'
                    value={clientsQuery}
                    onChange={e => setClientsQuery(e.target.value)}
                  />
                </div>
              </div>

              <CommonList items={toClientListItems(clientsPaged)} columns={3} />

              <div className='mt-4'>
                <CommonPagination
                  currentPage={clientsPage}
                  totalPages={clientsTotalPages}
                  itemsPerPage={clientsPerPage}
                  onPageChange={setClientsPage}
                  onItemsPerPageChange={setClientsPerPage}
                />
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
