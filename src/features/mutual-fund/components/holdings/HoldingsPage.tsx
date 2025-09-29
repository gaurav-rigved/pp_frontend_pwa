import { useState } from 'react';
import HoldingsTable, { type Holding } from './HoldingsTable';
import HoldingsPagination from './HoldingsPagination';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Search, Eye, Download } from 'lucide-react';

// Sample data - replace with actual API calls
const sampleHoldings: Holding[] = [
  {
    id: '1',
    fundName: 'Nippon India Small Cap Fund Regular Growth',
    currentValue: '₹1,12,500',
    investedValue: '₹1,00,000',
    totalUnits: '20',
    folioNumber: 'MF123456789',
    unrealizedGainLoss: '₹12,000',
    absoluteReturns: '12.50%',
    annualisedReturns: '8.10%',
    isPositive: true,
  },
  {
    id: '2',
    fundName: 'Quant Small Cap Fund Regular Growth',
    currentValue: '₹92,000',
    investedValue: '₹70,000',
    totalUnits: '10',
    folioNumber: 'MF123456788',
    unrealizedGainLoss: '₹12,000',
    absoluteReturns: '12.50%',
    annualisedReturns: '8.10%',
    isPositive: true,
  },
  {
    id: '3',
    fundName: 'Motilal Oswal Midcap Fund Regular Growth',
    currentValue: '₹44,000',
    investedValue: '₹60,000',
    totalUnits: '30',
    folioNumber: 'MF123456787',
    unrealizedGainLoss: '₹6,000',
    absoluteReturns: '12.00%',
    annualisedReturns: '8.50%',
    isPositive: false,
  },
  {
    id: '4',
    fundName: 'HDFC Flexi Cap Fund Regular Growth',
    currentValue: '₹35,067',
    investedValue: '₹50,000',
    totalUnits: '05',
    folioNumber: 'MF123456786',
    unrealizedGainLoss: '₹12,000',
    absoluteReturns: '12.50%',
    annualisedReturns: '8.10%',
    isPositive: true,
  },
  {
    id: '5',
    fundName: 'Nippon India Small Cap Fund Regular Growth',
    currentValue: '₹35,067',
    investedValue: '₹40,000',
    totalUnits: '04',
    folioNumber: 'MF123456785',
    unrealizedGainLoss: '₹6,000',
    absoluteReturns: '12.00%',
    annualisedReturns: '8.50%',
    isPositive: false,
  },
];

export default function HoldingsPage() {
  const [searchValue, setSearchValue] = useState('');
  const [currentPage, setCurrentPage] = useState(3);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [holdings] = useState<Holding[]>(sampleHoldings);
  const [activeTab, setActiveTab] = useState('holdings');

  const handleSortFilters = () => {
    console.log('Sort/Filters clicked');
    // Open sort/filters dialog
  };

  const handleDownload = () => {
    console.log('Download clicked');
    // Trigger download
  };

  const handleHoldingClick = (holding: Holding) => {
    console.log('Holding clicked:', holding);
    // Navigate to holding details or perform action
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleItemsPerPageChange = (newItemsPerPage: number) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1); // Reset to first page when changing items per page
  };

  const tabs = [
    { id: 'holdings', label: 'Holdings' },
    { id: 'transactions', label: 'Transactions' },
    { id: 'sips', label: 'SIPs' },
    { id: 'proposals', label: 'Proposal' },
  ];

  return (
    <Card className='bg-white border border-gray-200 rounded-md shadow-sm'>
      <CardContent className='p-0'>
        {/* Tabs */}
        <div className='border-b border-gray-200'>
          <div className='flex overflow-x-auto'>
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-2 sm:px-6 sm:py-3 text-xs sm:text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className='p-3 sm:p-4 space-y-3 sm:space-y-4'>
          {/* Search and Sort Controls */}
          <div className='flex flex-col gap-3 sm:gap-4 sm:flex-row sm:items-center sm:justify-between'>
            <div className='relative w-full sm:w-auto'>
              <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400' />
              <Input
                placeholder='Search'
                value={searchValue}
                onChange={e => setSearchValue(e.target.value)}
                className='w-full pl-10 sm:w-64'
              />
            </div>

            <div className='flex gap-2 w-full sm:w-auto'>
              <Button
                variant='outline'
                size='sm'
                onClick={handleSortFilters}
                className='border-gray-200 text-gray-700 hover:bg-gray-50 flex-1 sm:flex-none'
              >
                <Eye className='mr-2 h-4 w-4' />
                <span className='hidden sm:inline'>Sort/Filters</span>
                <span className='sm:hidden'>Sort</span>
              </Button>

              <Button
                variant='outline'
                size='sm'
                onClick={handleDownload}
                className='border-gray-200 text-gray-700 hover:bg-gray-50 flex-1 sm:flex-none'
              >
                <Download className='mr-2 h-4 w-4' />
                <span className='hidden sm:inline'>Download</span>
                <span className='sm:hidden'>Download</span>
              </Button>
            </div>
          </div>

          {/* Tab Content */}
          {activeTab === 'holdings' && (
            <>
              {/* Holdings Table */}
              <HoldingsTable holdings={holdings} onHoldingClick={handleHoldingClick} />

              {/* Pagination */}
              <HoldingsPagination
                currentPage={currentPage}
                totalPages={99}
                itemsPerPage={itemsPerPage}
                onPageChange={handlePageChange}
                onItemsPerPageChange={handleItemsPerPageChange}
              />
            </>
          )}

          {activeTab === 'transactions' && (
            <div className='text-center py-8 text-gray-500'>
              Transactions content will be displayed here
            </div>
          )}

          {activeTab === 'sips' && (
            <div className='text-center py-8 text-gray-500'>
              SIPs content will be displayed here
            </div>
          )}

          {activeTab === 'proposals' && (
            <div className='text-center py-8 text-gray-500'>
              Proposals content will be displayed here
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
