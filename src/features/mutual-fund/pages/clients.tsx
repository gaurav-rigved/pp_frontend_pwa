import { useState } from 'react';
import ClientsHeader from '../components/clients/ClientsHeader';
import ClientsMetrics from '../components/clients/ClientsMetrics';
import ClientsTable, { type Client } from '../components/clients/ClientsTable';
import ClientsPagination from '../components/clients/ClientsPagination';
import SortFiltersDialog from '../components/clients/SortFiltersDialog';
import ActiveFilters from '../components/clients/ActiveFilters';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Users, Search, Eye, Download } from 'lucide-react';

// Sample data - replace with actual API calls
const sampleClients: Client[] = [
  {
    id: '1',
    name: 'Ashish Saraf',
    createdDate: '25 Aug 25',
    mobileNumber: '9877653467',
    currentValue: '-',
    investedValue: '-',
    activeSip: '00',
    sipValue: '00',
    kycStatus: 'verified',
  },
  {
    id: '2',
    name: 'Rahul Mahajan',
    createdDate: '24 Aug 25',
    mobileNumber: '8976786543',
    currentValue: '-',
    investedValue: '-',
    activeSip: '00',
    sipValue: '00',
    kycStatus: 'submitted',
  },
  {
    id: '3',
    name: 'Ajitz Kadam',
    createdDate: '23 Aug 25',
    mobileNumber: '9871234567',
    currentValue: '₹10,50,067',
    investedValue: '₹11,00,000',
    activeSip: '10',
    sipValue: '₹10,50,067',
    kycStatus: 'verified',
  },
  {
    id: '4',
    name: 'Aditya Singh',
    createdDate: '22 Aug 25',
    mobileNumber: '6719874356',
    currentValue: '-',
    investedValue: '-',
    activeSip: '00',
    sipValue: '00',
    kycStatus: 'rejected',
  },
  {
    id: '5',
    name: 'Shloka Mehta',
    createdDate: '21 Aug 25',
    mobileNumber: '8972345678',
    currentValue: '-',
    investedValue: '-',
    activeSip: '00',
    sipValue: '00',
    kycStatus: 'pending',
  },
];

const sampleMetrics = {
  totalClients: 250,
  activeClients: 200,
  inactiveClients: 50,
};

interface AppliedFilter {
  id: string;
  label: string;
  value: string;
}

interface ClientFilters {
  fromDate: string;
  toDate: string;
  kycStatus: string;
  clientStatus: string;
  sortByCreatedDate: string;
  sortByCurrentValue: string;
  sortByActiveSips: string;
}

export default function ClientsPage() {
  const [searchValue, setSearchValue] = useState('');
  const [currentPage, setCurrentPage] = useState(3);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [clients] = useState<Client[]>(sampleClients);
  const [isFilterDialogOpen, setIsFilterDialogOpen] = useState(false);
  const [appliedFilters, setAppliedFilters] = useState<AppliedFilter[]>([]);

  const handleAddClient = () => {
    console.log('Add client clicked');
    // Navigate to add client form
  };

  const handleCreateProposal = () => {
    console.log('Create proposal clicked');
    // Navigate to create proposal form
  };

  const handleSortFilters = () => {
    setIsFilterDialogOpen(true);
  };

  const handleApplyFilters = (filters: ClientFilters) => {
    console.log('Applied filters:', filters);

    // Convert filters to display format
    const newFilters: AppliedFilter[] = [];

    // Date range filter
    if (filters.fromDate && filters.toDate) {
      newFilters.push({
        id: 'date-range',
        label: 'From date',
        value: `${formatDate(filters.fromDate)} | To date: ${formatDate(filters.toDate)}`,
      });
    }

    // KYC status filters
    if (filters.kycStatus) {
      newFilters.push({
        id: 'kyc-status',
        label: 'KYC status',
        value: filters.kycStatus.charAt(0).toUpperCase() + filters.kycStatus.slice(1),
      });
    }

    // Client status filter
    if (filters.clientStatus) {
      newFilters.push({
        id: 'client-status',
        label: 'Client status',
        value: filters.clientStatus.charAt(0).toUpperCase() + filters.clientStatus.slice(1),
      });
    }

    // Sort filters
    if (filters.sortByCreatedDate) {
      newFilters.push({
        id: 'sort-created-date',
        label: 'Created date',
        value:
          filters.sortByCreatedDate === 'newest' ? 'Latest created date' : 'Oldest created date',
      });
    }

    if (filters.sortByCurrentValue) {
      newFilters.push({
        id: 'sort-current-value',
        label: 'Current value',
        value: filters.sortByCurrentValue === 'high' ? 'High to low' : 'Low to high',
      });
    }

    if (filters.sortByActiveSips) {
      newFilters.push({
        id: 'sort-active-sips',
        label: 'Active SIPs',
        value: filters.sortByActiveSips === 'high' ? 'High to low' : 'Low to high',
      });
    }

    setAppliedFilters(newFilters);
    // Apply filters to client data
  };

  const handleResetFilters = () => {
    console.log('Reset filters');
    setAppliedFilters([]);
    // Reset filters and refresh data
  };

  const handleRemoveFilter = (filterId: string) => {
    setAppliedFilters(prev => prev.filter(filter => filter.id !== filterId));
  };

  const handleClearAllFilters = () => {
    setAppliedFilters([]);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: '2-digit' });
  };

  const handleDownload = () => {
    console.log('Download clicked');
    // Trigger download
  };

  const handleClientClick = (client: Client) => {
    console.log('Client clicked:', client);
    // Navigate to client details
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleItemsPerPageChange = (newItemsPerPage: number) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1); // Reset to first page when changing items per page
  };

  // Show empty state if no clients
  if (clients.length === 0) {
    return (
      <div className='mx-auto w-full max-w-screen-2xl p-4 sm:p-6'>
        <div className='flex min-h-[60vh] flex-col items-center justify-center text-center'>
          <div className='mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gray-100 text-gray-400'>
            <Users className='h-12 w-12' />
          </div>
          <h1 className='text-lg font-semibold text-slate-900'>No client added</h1>
          <p className='mt-2 max-w-xl text-sm text-slate-600'>
            Your path to a higher income starts here. Our seamless process makes it quick and easy
            to add your first mutual fund client and start earning commissions once they invest.
          </p>
          <Button
            className='mt-6 bg-blue-600 text-white hover:bg-blue-700'
            onClick={handleAddClient}
          >
            Add client
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className='mx-auto w-full max-w-screen-2xl p-4 sm:p-6'>
      <div className='space-y-4'>
        {/* Header */}
        <ClientsHeader onAddClient={handleAddClient} onCreateProposal={handleCreateProposal} />

        {/* Metrics */}
        <ClientsMetrics metrics={sampleMetrics} />

        {/* Search and Sort Controls */}
        <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
          <div className='relative'>
            <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400' />
            <Input
              placeholder='Search'
              value={searchValue}
              onChange={e => setSearchValue(e.target.value)}
              className='w-full pl-10 sm:w-64'
            />
          </div>

          <div className='flex gap-2'>
            <Button
              variant='outline'
              size='sm'
              onClick={handleSortFilters}
              className='border-gray-200 text-gray-700 hover:bg-gray-50'
            >
              <Eye className='mr-2 h-4 w-4' />
              Sort/Filters
            </Button>

            <Button
              variant='outline'
              size='sm'
              onClick={handleDownload}
              className='border-gray-200 text-gray-700 hover:bg-gray-50'
            >
              <Download className='mr-2 h-4 w-4' />
              Download
            </Button>
          </div>
        </div>

        {/* Active Filters */}
        <ActiveFilters
          filters={appliedFilters.map(filter => ({
            id: filter.id,
            label: filter.label,
            value: filter.value,
            onRemove: () => handleRemoveFilter(filter.id),
          }))}
          onClearAll={handleClearAllFilters}
        />

        {/* Clients Table */}
        <ClientsTable clients={clients} onClientClick={handleClientClick} />

        {/* Pagination */}
        <ClientsPagination
          currentPage={currentPage}
          totalPages={99}
          itemsPerPage={itemsPerPage}
          onPageChange={handlePageChange}
          onItemsPerPageChange={handleItemsPerPageChange}
        />
      </div>

      {/* Sort/Filters Dialog */}
      <SortFiltersDialog
        isOpen={isFilterDialogOpen}
        onClose={() => setIsFilterDialogOpen(false)}
        onApply={handleApplyFilters}
        onReset={handleResetFilters}
      />
    </div>
  );
}
