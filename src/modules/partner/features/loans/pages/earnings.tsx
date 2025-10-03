import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Eye } from 'lucide-react';
import SummaryCards from '@/modules/partner/features/loans/components/earnings/SummaryCards';
import DisbursementList from '@/modules/partner/features/loans/components/earnings/DisbursementList';
import LeadsCommissionList from '@/modules/partner/features/loans/components/earnings/LeadsCommissionList';
import type { CommonListItem } from '@/components/CommonList';
import { type MonthYear } from '@/components/ui/month-range-picker';

interface EarningsData {
  id: string;
  name: string;
  date: string;
  tranchName: string;
  sanctionAmt: number;
  disbursedAmt: number;
  earning: number;
}

export default function EarningsPage(): React.ReactElement {
  const formatINR = (amount: number): string => `₹${amount.toLocaleString('en-IN')}`;

  const [currentPage, setCurrentPage] = React.useState(1);
  const [itemsPerPage, setItemsPerPage] = React.useState(5);
  const [searchValue, setSearchValue] = React.useState('');
  const [from, setFrom] = React.useState<MonthYear | null>(null);
  const [to, setTo] = React.useState<MonthYear | null>(null);
  const [activeTab, setActiveTab] = React.useState('disbursement');

  const earningsData: EarningsData[] = [
    {
      id: '1',
      name: 'Ajit Kadam',
      date: '30 Aug 25',
      tranchName: 'Tranch 2',
      sanctionAmt: 100000,
      disbursedAmt: 90000,
      earning: 980,
    },
    {
      id: '2',
      name: 'Aarav Sharma',
      date: '25 Aug 25',
      tranchName: 'Tranch 1',
      sanctionAmt: 100000,
      disbursedAmt: 90000,
      earning: 980,
    },
    {
      id: '3',
      name: 'Anaya Gupta',
      date: '20 Aug 25',
      tranchName: 'Tranch 2',
      sanctionAmt: 100000,
      disbursedAmt: 90000,
      earning: 980,
    },
    {
      id: '4',
      name: 'Ashish Sampat',
      date: '15 Aug 25',
      tranchName: 'Tranch 1',
      sanctionAmt: 100000,
      disbursedAmt: 90000,
      earning: 980,
    },
    {
      id: '5',
      name: 'Priya Patel',
      date: '10 Aug 25',
      tranchName: 'Tranch 2',
      sanctionAmt: 100000,
      disbursedAmt: 90000,
      earning: 980,
    },
    {
      id: '6',
      name: 'Rahul Singh',
      date: '5 Aug 25',
      tranchName: 'Tranch 1',
      sanctionAmt: 100000,
      disbursedAmt: 90000,
      earning: 980,
    },
    {
      id: '7',
      name: 'Sneha Kumar',
      date: '1 Aug 25',
      tranchName: 'Tranch 2',
      sanctionAmt: 100000,
      disbursedAmt: 90000,
      earning: 980,
    },
    {
      id: '8',
      name: 'Vikram Joshi',
      date: '28 Jul 25',
      tranchName: 'Tranch 1',
      sanctionAmt: 100000,
      disbursedAmt: 90000,
      earning: 980,
    },
  ];

  const indexFromLabel = (label: string) => {
    // label like '30 Aug 25' -> month short is index 1
    const parts = label.split(' ');
    const mon = parts[1];
    const year = parseInt(parts[2], 10);
    const months = [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ];
    const mIdx = months.findIndex(m => m === mon);
    return (2000 + year) * 12 + mIdx; // assume yy -> 20yy
  };

  const monthIndex = (v: MonthYear) => v.year * 12 + v.month;

  const filteredData = earningsData.filter(item => {
    const matchesText = item.name.toLowerCase().includes(searchValue.toLowerCase());
    if (!from || !to) return matchesText;
    const idx = indexFromLabel(item.date);
    return matchesText && idx >= monthIndex(from) && idx <= monthIndex(to);
  });

  const totalPages = Math.max(1, Math.ceil(filteredData.length / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const pagedData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  const listItems: CommonListItem[] = pagedData.map(earning => ({
    id: earning.id,
    title: earning.name,
    fields: [
      { label: 'Date:', value: earning.date },
      { label: 'Tranch name:', value: earning.tranchName },
      { label: 'Sanction amt:', value: formatINR(earning.sanctionAmt) },
      { label: 'Disbursed amt:', value: formatINR(earning.disbursedAmt) },
      { label: 'Earning:', value: formatINR(earning.earning) },
    ],
  }));

  // Leads tab data
  const leadsCommissionData = [
    { id: 'l1', name: 'Ajit Kadam', total: 6730, paid: 3920, pending: 2800 },
    { id: 'l2', name: 'Aarav Sharma', total: 5730, paid: 3120, pending: 2600 },
  ];

  const leadsFiltered = leadsCommissionData.filter(item =>
    item.name.toLowerCase().includes(searchValue.toLowerCase())
  );
  const leadsTotalPages = Math.max(1, Math.ceil(leadsFiltered.length / itemsPerPage));
  const leadsStartIdx = (currentPage - 1) * itemsPerPage;
  const leadsPaged = leadsFiltered.slice(leadsStartIdx, leadsStartIdx + itemsPerPage);
  const leadsItems: CommonListItem[] = leadsPaged.map(l => ({
    id: l.id,
    title: l.name,
    fields: [
      { label: 'Total commission:', value: formatINR(l.total) },
      { label: 'Paid:', value: formatINR(l.paid) },
      { label: 'Pending:', value: formatINR(l.pending) },
    ],
  }));

  // monthOptions not needed with range picker

  return (
    <div className='mx-auto w-full max-w-screen-2xl p-4 sm:p-6'>
      {/* Earnings Summary Cards */}
      <SummaryCards
        items={[
          { label: 'Total earnings', value: '₹6,720' },
          { label: 'Q1 FY 24-25', value: '₹6,020' },
          { label: 'Q2 FY 24-25', value: '₹6,020' },
        ]}
      />

      {/* Earnings/Commission Listing Section */}
      <div className='rounded-lg border border-gray-200 bg-white p-4'>
        {/* Title and Tabs */}
        <div className='mb-4 flex items-center justify-between'>
          <h2 className='text-lg font-semibold text-gray-900'>Earnings listing</h2>
          <Eye className='h-5 w-5 text-blue-600' />
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className='w-full justify-start bg-transparent border-b border-gray-200 rounded-none p-0'>
            <div className='flex gap-8'>
              <TabsTrigger
                value='disbursement'
                className='rounded-none bg-transparent text-gray-500 data-[state=active]:text-blue-600 data-[state=active]:shadow-none relative after:absolute after:left-0 after:-bottom-[1px] after:h-[2px] after:w-full after:scale-x-0 data-[state=active]:after:scale-x-100 after:bg-blue-600 after:transition-transform'
              >
                Disbursement
              </TabsTrigger>
              <TabsTrigger
                value='leads'
                className='rounded-none bg-transparent text-gray-500 data-[state=active]:text-blue-600 data-[state=active]:shadow-none relative after:absolute after:left-0 after:-bottom-[1px] after:h-[2px] after:w-full after:scale-x-0 data-[state=active]:after:scale-x-100 after:bg-blue-600 after:transition-transform'
              >
                Leads
              </TabsTrigger>
            </div>
          </TabsList>

          <TabsContent value='disbursement'>
            <DisbursementList
              items={listItems}
              currentPage={currentPage}
              totalPages={totalPages}
              itemsPerPage={itemsPerPage}
              onPageChange={setCurrentPage}
              onItemsPerPageChange={setItemsPerPage}
              searchValue={searchValue}
              onSearchChange={setSearchValue}
              from={from}
              to={to}
              onMonthRangeApply={(f, t) => {
                setFrom(f);
                setTo(t);
              }}
            />
          </TabsContent>

          <TabsContent value='leads'>
            <LeadsCommissionList
              items={leadsItems}
              currentPage={currentPage}
              totalPages={leadsTotalPages}
              itemsPerPage={itemsPerPage}
              onPageChange={setCurrentPage}
              onItemsPerPageChange={setItemsPerPage}
              searchValue={searchValue}
              onSearchChange={setSearchValue}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
