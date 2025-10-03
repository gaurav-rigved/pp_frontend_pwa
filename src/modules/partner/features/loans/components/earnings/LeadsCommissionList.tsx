import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import CommonList, { type CommonListItem } from '@/components/CommonList';
import CommonPagination from '@/components/CommonPagination';
import { Download } from 'lucide-react';

interface LeadsCommissionListProps {
  items: CommonListItem[];
  currentPage: number;
  totalPages: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
  onItemsPerPageChange: (n: number) => void;
  searchValue: string;
  onSearchChange: (v: string) => void;
}

export default function LeadsCommissionList(props: LeadsCommissionListProps): React.ReactElement {
  const {
    items,
    currentPage,
    totalPages,
    itemsPerPage,
    onPageChange,
    onItemsPerPageChange,
    searchValue,
    onSearchChange,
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
        <Button variant='outline' size='sm'>
          <Download className='h-4 w-4' />
        </Button>
      </div>

      <CommonList items={items} columns={3} />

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
