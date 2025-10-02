import React from 'react';
import { Button } from '../../../../components/ui/button';
import { Download, Filter, Plus, Search } from 'lucide-react';
import ProposalsEmptyState from '../components/proposals/EmptyState';
import CommonList, { type CommonListItem } from '../../../../components/CommonList';
import CommonPagination from '../../../../components/CommonPagination';
import { Input } from '../../../../components/ui/input';

type ProposalStatus = 'Sent' | 'Saved' | 'Expired' | 'Executed';

type Proposal = {
  id: string;
  client: string;
  createdDate: string; // ISO
  mobile: string;
  type: 'SIP' | 'One-time';
  totalAmount: number;
  status: ProposalStatus;
};

const MOCK_PROPOSALS: Proposal[] = [
  {
    id: '1',
    client: 'Ashish Saraf',
    createdDate: '2025-07-30',
    mobile: '9912456734',
    type: 'SIP',
    totalAmount: 15000,
    status: 'Sent',
  },
  {
    id: '2',
    client: 'Rahul Shinde',
    createdDate: '2025-07-30',
    mobile: '9912456734',
    type: 'SIP',
    totalAmount: 15000,
    status: 'Saved',
  },
  {
    id: '3',
    client: 'Shloka Mehta',
    createdDate: '2025-07-30',
    mobile: '9912456734',
    type: 'One-time',
    totalAmount: 30000,
    status: 'Saved',
  },
  {
    id: '4',
    client: 'Vikas Patel',
    createdDate: '2025-07-30',
    mobile: '9912456734',
    type: 'One-time',
    totalAmount: 80000,
    status: 'Sent',
  },
  {
    id: '5',
    client: 'Akashay Singh',
    createdDate: '2025-07-30',
    mobile: '9912456734',
    type: 'One-time',
    totalAmount: 55000,
    status: 'Expired',
  },
  {
    id: '6',
    client: 'Manoj Kumar',
    createdDate: '2025-07-30',
    mobile: '9912456734',
    type: 'One-time',
    totalAmount: 55000,
    status: 'Executed',
  },
];

const statusToBadge: Record<
  ProposalStatus,
  { text: string; variant: 'info' | 'warning' | 'destructive' | 'success' }
> = {
  Sent: { text: 'Sent', variant: 'info' },
  Saved: { text: 'Saved', variant: 'warning' },
  Expired: { text: 'Expired', variant: 'destructive' },
  Executed: { text: 'Executed', variant: 'success' },
};

function formatCurrency(amount: number): string {
  return amount.toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  });
}

export default function ProposalsPage(): React.ReactElement {
  const [query, setQuery] = React.useState<string>('');
  const [page, setPage] = React.useState<number>(1);
  const [perPage, setPerPage] = React.useState<number>(5);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return MOCK_PROPOSALS.filter(
      p => !q || p.client.toLowerCase().includes(q) || p.mobile.includes(q)
    );
  }, [query]);

  const start = (page - 1) * perPage;
  const paged = filtered.slice(start, start + perPage);
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));

  const items: CommonListItem[] = paged.map(p => ({
    id: p.id,
    title: p.client,
    fields: [
      {
        label: 'Created date:',
        value: new Date(p.createdDate).toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: '2-digit',
        }),
      },
      { label: 'Mobile number:', value: p.mobile },
      { label: 'Proposal type:', value: p.type },
      { label: 'Total amount:', value: formatCurrency(p.totalAmount) },
      {
        label: 'Status:',
        value: statusToBadge[p.status].text,
        badgeVariant: statusToBadge[p.status].variant,
      },
    ],
  }));

  React.useEffect(() => {
    setPage(1);
  }, [query, perPage]);

  const hasData = filtered.length > 0;

  return (
    <div className='mx-auto w-full max-w-screen-2xl p-4 sm:p-6'>
      {/* Header Card */}
      <div className='border border-gray-200 rounded-lg bg-white mb-4'>
        <div className='flex items-center justify-between p-4 sm:p-5'>
          <h2 className='text-base font-medium text-gray-900'>Proposal listing</h2>
          <div className='flex items-center gap-2'>
            <Button size='sm' className='h-8'>
              <Plus className='h-4 w-4 mr-2' />
              Create new proposal
            </Button>
          </div>
        </div>
      </div>

      {/* Content Card */}
      <div className='border border-gray-200 rounded-lg bg-white'>
        {/* Toolbar */}
        <div className='p-4 sm:p-5 pb-2'>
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
              <Button variant='outline' size='sm' className='h-9'>
                <Filter className='h-4 w-4 mr-2' />
                Sort/Filters
              </Button>
              <Button variant='outline' size='sm' className='h-9'>
                <Download className='h-4 w-4' />
              </Button>
            </div>
          </div>
        </div>

        {hasData ? (
          <div className='p-4 sm:p-5 pt-0'>
            <CommonList items={items} columns={5} />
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
        ) : (
          <ProposalsEmptyState />
        )}
      </div>
    </div>
  );
}
