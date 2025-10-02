import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import CommonList, { type CommonListItem } from '@/components/CommonList';
import CommonPagination from '@/components/CommonPagination';
import BulkUploadDialog from '../components/leads/BulkUploadDialog';
import { Users, IdCard, Banknote, PiggyBank } from 'lucide-react';
import LeadDetailsDrawer from '../components/leads/LeadDetailsDrawer';

export default function EduLoanLeadsPage(): React.ReactElement {
  const navigate = useNavigate();
  const [isBulkOpen, setIsBulkOpen] = React.useState(false);
  const [searchValue, setSearchValue] = React.useState('');
  const [currentPage, setCurrentPage] = React.useState(1);
  const [itemsPerPage, setItemsPerPage] = React.useState(5);

  type LeadStatus = 'In review' | 'Submitted' | 'Rejected' | 'Sanctioned';
  interface LeadDetail {
    id: string;
    name: string;
    phone: string;
    email: string;
    city: string;
    status: LeadStatus;
  }

  const leads: LeadDetail[] = [
    {
      id: '1',
      name: 'Ashish Saraf',
      phone: '8898234567',
      email: 'ajitkadam34@gmail.com',
      city: 'Mumbai',
      status: 'In review',
    },
    {
      id: '2',
      name: 'Ajitz Kadam',
      phone: '9898234565',
      email: 'rahuldubey12@gmail.com',
      city: 'Mumbai',
      status: 'Submitted',
    },
    {
      id: '3',
      name: 'Aditya Singh',
      phone: '8498234500',
      email: 'anandgupta@gmail.com',
      city: 'Pune',
      status: 'Rejected',
    },
    {
      id: '4',
      name: 'Arjun Patel',
      phone: '8398234587',
      email: 'sayalipatil@gmail.com',
      city: 'Mumbai',
      status: 'Sanctioned',
    },
    {
      id: '5',
      name: 'Isha Devi',
      phone: '9098234543',
      email: 'aniruddhabrar@gmail.com',
      city: 'Delhi',
      status: 'In review',
    },
  ];

  const statusToVariant: Record<LeadStatus, 'warning' | 'info' | 'destructive' | 'success'> = {
    'In review': 'warning',
    Submitted: 'info',
    Rejected: 'destructive',
    Sanctioned: 'success',
  };

  const allItems: CommonListItem[] = leads.map(lead => ({
    id: lead.id,
    title: lead.name,
    fields: [
      { label: 'Created date:', value: '24 Aug 25' },
      { label: 'Mobile number:', value: lead.phone },
      {
        label: 'Email:',
        value: lead.email.replace('@', '@').slice(0, 18) + '…',
        className: 'truncate',
      },
      { label: 'City:', value: lead.city },
      { label: 'Country of study:', value: 'USA' },
      { label: 'Status:', value: lead.status, badgeVariant: statusToVariant[lead.status] },
      { label: 'Timeline:', value: 'View', className: 'text-blue-600' },
    ],
  }));

  const filtered = allItems.filter(item =>
    item.title.toLowerCase().includes(searchValue.toLowerCase())
  );
  const totalPages = Math.max(1, Math.ceil(filtered.length / itemsPerPage));
  React.useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [totalPages, currentPage]);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const pagedItems = filtered.slice(startIndex, startIndex + itemsPerPage);
  const [selectedLeadId, setSelectedLeadId] = React.useState<string | null>(null);
  const selectedLead = selectedLeadId ? (leads.find(l => l.id === selectedLeadId) ?? null) : null;

  const metrics = [
    { label: 'Total leads', value: allItems.length.toString(), icon: Users },
    { label: 'Total logins', value: '00', icon: IdCard },
    { label: 'Total sanctioned', value: '₹00', icon: Banknote },
    { label: 'Total disbursement', value: '₹00', icon: PiggyBank },
  ];

  return (
    <div className='mx-auto w-full max-w-screen-2xl p-4 sm:p-6'>
      {/* Header */}
      <div className='rounded-lg border border-gray-200 bg-white p-4'>
        <div className='flex items-center justify-between'>
          <h1 className='text-lg font-semibold text-slate-900'>Loan leads</h1>
          <div className='flex gap-2'>
            <Button
              variant='outline'
              className='border-blue-600 text-blue-600'
              onClick={() => navigate('/edu-loan/leads/new')}
            >
              Add lead
            </Button>
            <Button
              className='bg-blue-600 text-white hover:bg-blue-700'
              onClick={() => setIsBulkOpen(true)}
            >
              Upload bulk leads
            </Button>
          </div>
        </div>
      </div>

      {/* Metrics */}
      <div className='mt-4 grid grid-cols-1 gap-3 sm:grid-cols-4'>
        {metrics.map(({ label, value, icon: Icon }, idx) => (
          <div
            key={idx}
            className='rounded-lg border border-gray-200 bg-white p-4 relative overflow-hidden'
          >
            <div className='absolute right-3 top-3 rounded-full bg-emerald-50 p-2'>
              <Icon className='h-4 w-4 text-emerald-600' />
            </div>
            <p className='text-sm text-gray-600'>{label}</p>
            <p className='mt-1 text-xl font-semibold'>{value}</p>
          </div>
        ))}
      </div>

      {/* Search/Sort/Export + List in a white card */}
      <div className='mt-4 rounded-lg border border-gray-200 bg-white p-4'>
        <div className='flex items-center justify-between gap-3'>
          <Input
            placeholder='Search'
            value={searchValue}
            onChange={e => setSearchValue(e.target.value)}
            className='max-w-xs'
          />
          <div className='flex items-center gap-2'>
            <Button variant='outline'>Sort/Filters</Button>
            <Button variant='outline'>Export</Button>
          </div>
        </div>

        <div className='mt-4'>
          <CommonList
            items={pagedItems}
            columns={7}
            onItemClick={item => setSelectedLeadId(item.id)}
          />
        </div>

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

      {/* Bulk upload */}
      <BulkUploadDialog open={isBulkOpen} onOpenChange={setIsBulkOpen} />

      {/* Details Drawer */}
      <LeadDetailsDrawer
        open={!!selectedLead}
        onOpenChange={open => !open && setSelectedLeadId(null)}
        lead={
          selectedLead
            ? {
                name: selectedLead.name,
                phone: selectedLead.phone,
                email: selectedLead.email,
                city: selectedLead.city,
                status: selectedLead.status,
              }
            : null
        }
        statusVariant={selectedLead ? statusToVariant[selectedLead.status] : 'warning'}
      />
    </div>
  );
}
