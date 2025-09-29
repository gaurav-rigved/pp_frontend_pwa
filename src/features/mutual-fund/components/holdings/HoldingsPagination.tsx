import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface HoldingsPaginationProps {
  currentPage: number;
  totalPages: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
  onItemsPerPageChange: (itemsPerPage: number) => void;
}

export default function HoldingsPagination({
  currentPage,
  totalPages,
  itemsPerPage,
  onPageChange,
  onItemsPerPageChange,
}: HoldingsPaginationProps) {
  const generatePageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 7;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Always show first page
      pages.push(1);

      if (currentPage <= 4) {
        // Show first 5 pages + ellipsis + last page
        for (let i = 2; i <= 5; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 3) {
        // Show first page + ellipsis + last 5 pages
        pages.push('...');
        for (let i = totalPages - 4; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        // Show first page + ellipsis + current-1, current, current+1 + ellipsis + last page
        pages.push('...');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(totalPages);
      }
    }

    return pages;
  };

  const pageNumbers = generatePageNumbers();

  return (
    <div className='flex justify-end'>
      {/* Mobile Pagination */}
      <div className='flex items-center sm:hidden'>
        <div className='flex items-center border border-gray-200 rounded-md overflow-hidden'>
          <Button
            variant='ghost'
            size='sm'
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className='h-8 w-8 p-0 border-r border-gray-200 rounded-none hover:bg-gray-50'
          >
            <ChevronLeft className='h-4 w-4 text-blue-600' />
          </Button>

          <div className='px-4 py-2 text-sm text-gray-700 min-w-[80px] text-center'>
            <span className='font-medium'>{currentPage}</span>
            <span className='text-gray-500'> of {totalPages}</span>
          </div>

          <Button
            variant='ghost'
            size='sm'
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className='h-8 w-8 p-0 border-l border-gray-200 rounded-none hover:bg-gray-50'
          >
            <ChevronRight className='h-4 w-4 text-blue-600' />
          </Button>
        </div>
      </div>

      {/* Desktop Pagination */}
      <div className='hidden sm:flex items-center gap-3'>
        <Button
          variant='outline'
          size='sm'
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className='h-8 w-8 p-0'
        >
          <ChevronLeft className='h-4 w-4' />
        </Button>

        <div className='flex gap-1'>
          {pageNumbers.map((page, index) => (
            <Button
              key={index}
              variant={page === currentPage ? 'default' : 'outline'}
              size='sm'
              onClick={() => typeof page === 'number' && onPageChange(page)}
              disabled={page === '...'}
              className={`h-8 w-8 p-0 ${
                page === currentPage
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'border-gray-200 text-gray-700 hover:bg-gray-50'
              }`}
            >
              {page}
            </Button>
          ))}
        </div>

        <Button
          variant='outline'
          size='sm'
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className='h-8 w-8 p-0'
        >
          <ChevronRight className='h-4 w-4' />
        </Button>

        <Select
          value={itemsPerPage.toString()}
          onValueChange={value => onItemsPerPageChange(parseInt(value))}
        >
          <SelectTrigger className='h-8 w-28'>
            <div className='flex w-full items-center justify-between'>
              <span className='tabular-nums text-sm'>
                <SelectValue />
              </span>
              <span className='ml-1 text-gray-600 text-sm'>per page</span>
            </div>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value='5'>05</SelectItem>
            <SelectItem value='10'>10</SelectItem>
            <SelectItem value='20'>20</SelectItem>
            <SelectItem value='50'>50</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
