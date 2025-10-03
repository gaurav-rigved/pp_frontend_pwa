import { Badge } from '@/components/ui/badge';
import { X } from 'lucide-react';

interface FilterChip {
  id: string;
  label: string;
  value: string;
  onRemove: () => void;
}

interface ActiveFiltersProps {
  filters: FilterChip[];
  onClearAll: () => void;
}

export default function ActiveFilters({ filters, onClearAll }: ActiveFiltersProps) {
  if (filters.length === 0) return null;

  return (
    <div className='flex flex-wrap items-center gap-2'>
      {filters.map(filter => (
        <Badge
          key={filter.id}
          variant='secondary'
          className='bg-blue-100 text-blue-800 border-blue-200 hover:bg-blue-200 px-3 py-1'
        >
          <span className='text-sm'>
            {filter.label}: {filter.value}
          </span>
          <button onClick={filter.onRemove} className='ml-2 hover:bg-blue-300 rounded-full p-0.5'>
            <X className='h-3 w-3' />
          </button>
        </Badge>
      ))}

      {filters.length > 1 && (
        <button
          onClick={onClearAll}
          className='text-sm text-blue-600 hover:text-blue-800 underline'
        >
          Clear all
        </button>
      )}
    </div>
  );
}
