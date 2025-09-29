import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Calendar, X } from 'lucide-react';

interface SortFiltersDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (filters: FilterState) => void;
  onReset: () => void;
}

interface FilterState {
  fromDate: string;
  toDate: string;
  kycStatus: string;
  clientStatus: string;
  sortByCreatedDate: string;
  sortByCurrentValue: string;
  sortByActiveSips: string;
}

export default function SortFiltersDialog({
  isOpen,
  onClose,
  onApply,
  onReset,
}: SortFiltersDialogProps) {
  const [filters, setFilters] = useState<FilterState>({
    fromDate: '',
    toDate: '',
    kycStatus: '',
    clientStatus: '',
    sortByCreatedDate: '',
    sortByCurrentValue: '',
    sortByActiveSips: '',
  });

  const handleApply = () => {
    onApply(filters);
    onClose();
  };

  const handleReset = () => {
    setFilters({
      fromDate: '',
      toDate: '',
      kycStatus: '',
      clientStatus: '',
      sortByCreatedDate: '',
      sortByCurrentValue: '',
      sortByActiveSips: '',
    });
    onReset();
  };

  const updateFilter = (key: keyof FilterState, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  if (!isOpen) return null;

  return (
    <div className='fixed inset-0 z-50 flex justify-end'>
      <div className='w-96 bg-white h-full shadow-lg'>
        <div className='p-6 h-full flex flex-col'>
          {/* Header */}
          <div className='flex items-center justify-between mb-6'>
            <h2 className='text-lg font-semibold text-gray-900'>Sort/Filters</h2>
            <Button
              variant='ghost'
              size='sm'
              onClick={onClose}
              className='h-8 w-8 p-0 hover:bg-gray-100'
            >
              <X className='h-4 w-4' />
            </Button>
          </div>

          {/* Content */}
          <div className='flex-1 space-y-6'>
            {/* Filters Section */}
            <div className='space-y-4'>
              <h3 className='text-sm font-medium text-gray-900'>Filters</h3>

              {/* Date Range */}
              <div className='grid grid-cols-2 gap-3'>
                <div className='space-y-2'>
                  <Label htmlFor='fromDate' className='text-sm text-gray-700'>
                    From date <span className='text-red-500'>*</span>
                  </Label>
                  <div className='relative'>
                    <Calendar className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400' />
                    <Input
                      id='fromDate'
                      type='date'
                      value={filters.fromDate}
                      onChange={e => updateFilter('fromDate', e.target.value)}
                      className='pl-10'
                    />
                  </div>
                </div>

                <div className='space-y-2'>
                  <Label htmlFor='toDate' className='text-sm text-gray-700'>
                    To date <span className='text-red-500'>*</span>
                  </Label>
                  <div className='relative'>
                    <Calendar className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400' />
                    <Input
                      id='toDate'
                      type='date'
                      value={filters.toDate}
                      onChange={e => updateFilter('toDate', e.target.value)}
                      className='pl-10'
                    />
                  </div>
                </div>
              </div>

              {/* KYC Status */}
              <div className='space-y-2'>
                <Label className='text-sm text-gray-700'>KYC status</Label>
                <Select
                  value={filters.kycStatus}
                  onValueChange={value => updateFilter('kycStatus', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder='Select' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='verified'>Verified</SelectItem>
                    <SelectItem value='submitted'>Submitted</SelectItem>
                    <SelectItem value='rejected'>Rejected</SelectItem>
                    <SelectItem value='pending'>Pending</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Client Status */}
              <div className='space-y-2'>
                <Label className='text-sm text-gray-700'>Client status</Label>
                <Select
                  value={filters.clientStatus}
                  onValueChange={value => updateFilter('clientStatus', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder='Select' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='active'>Active</SelectItem>
                    <SelectItem value='inactive'>Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Sort Section */}
            <div className='space-y-4'>
              <h3 className='text-sm font-medium text-gray-900'>Sort</h3>

              {/* Created Date */}
              <div className='space-y-2'>
                <Label className='text-sm text-gray-700'>Created date</Label>
                <Select
                  value={filters.sortByCreatedDate}
                  onValueChange={value => updateFilter('sortByCreatedDate', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder='Select' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='newest'>Newest first</SelectItem>
                    <SelectItem value='oldest'>Oldest first</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Current Value */}
              <div className='space-y-2'>
                <Label className='text-sm text-gray-700'>Current value</Label>
                <Select
                  value={filters.sortByCurrentValue}
                  onValueChange={value => updateFilter('sortByCurrentValue', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder='Select' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='high'>High to low</SelectItem>
                    <SelectItem value='low'>Low to high</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Active SIPs */}
              <div className='space-y-2'>
                <Label className='text-sm text-gray-700'>Active SIPs</Label>
                <Select
                  value={filters.sortByActiveSips}
                  onValueChange={value => updateFilter('sortByActiveSips', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder='Select' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='high'>High to low</SelectItem>
                    <SelectItem value='low'>Low to high</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Footer Buttons */}
          <div className='flex gap-3 pt-6 border-t border-gray-200'>
            <Button
              variant='outline'
              onClick={handleReset}
              className='flex-1 border-blue-600 text-blue-600 hover:bg-blue-50'
            >
              Reset all
            </Button>
            <Button
              onClick={handleApply}
              className='flex-1 bg-blue-600 text-white hover:bg-blue-700'
            >
              Apply now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
