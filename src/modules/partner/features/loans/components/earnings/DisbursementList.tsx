import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import CommonList, { type CommonListItem } from '@/components/CommonList';
import CommonPagination from '@/components/CommonPagination';
import { Filter, Download } from 'lucide-react';
import { MonthRangePicker, type MonthYear } from '@/components/ui/month-range-picker';

interface DisbursementListProps {
  items: CommonListItem[];
  currentPage: number;
  totalPages: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
  onItemsPerPageChange: (n: number) => void;
  searchValue: string;
  onSearchChange: (v: string) => void;
  from?: MonthYear | null;
  to?: MonthYear | null;
  onMonthRangeApply?: (from: MonthYear, to: MonthYear) => void;
}

export default function DisbursementList(props: DisbursementListProps): React.ReactElement {
  const {
    items,
    currentPage,
    totalPages,
    itemsPerPage,
    onPageChange,
    onItemsPerPageChange,
    searchValue,
    onSearchChange,
    from,
    to,
    onMonthRangeApply,
  } = props;

  return (
    <div>
      <div className='mb-4 flex items-center justify-between'>
        <Input
          placeholder='Search'
          value={searchValue}
          onChange={e => onSearchChange(e.target.value)}
          className='max-w-xs'
        />
        <div className='flex items-center gap-2'>
          <MonthRangePicker
            from={from ?? null}
            to={to ?? null}
            onApply={(f, t) => onMonthRangeApply && onMonthRangeApply(f, t)}
          />
          <Button variant='outline' size='sm'>
            <Filter className='mr-2 h-4 w-4' />
            Sort/Filters
          </Button>
          <Button variant='outline' size='sm'>
            <Download className='h-4 w-4' />
          </Button>
        </div>
      </div>

      <CommonList items={items} columns={5} />

      <div className='mt-4'>
        <CommonPagination
          currentPage={currentPage}
          totalPages={totalPages}
          itemsPerPage={itemsPerPage}
          onPageChange={onPageChange}
          onItemsPerPageChange={onItemsPerPageChange}
        />
      </div>
    </div>
  );
}
