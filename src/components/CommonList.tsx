import { Badge } from '@/components/ui/badge';

export type CommonListField = {
  label: string;
  value: string;
  // When provided, renders value as a colored badge
  badgeVariant?:
    | 'default'
    | 'secondary'
    | 'destructive'
    | 'outline'
    | 'success'
    | 'warning'
    | 'info';
  // Optional custom class for badge/text
  className?: string;
};

export type CommonListItem = {
  id: string;
  title: string;
  fields: CommonListField[];
};

interface CommonListProps {
  items: CommonListItem[];
  onItemClick?: (item: CommonListItem) => void;
  columns?: number; // when not provided, uses fields length per row
}

const badgeClassByVariant: Record<NonNullable<CommonListField['badgeVariant']>, string> = {
  default: 'bg-gray-100 text-gray-800',
  secondary: 'bg-blue-100 text-blue-800',
  destructive: 'bg-red-100 text-red-800',
  outline: 'bg-transparent border text-gray-700',
  success: 'bg-green-100 text-green-800',
  warning: 'bg-orange-100 text-orange-800',
  info: 'bg-sky-100 text-sky-800',
};

export default function CommonList({ items, onItemClick, columns }: CommonListProps) {
  return (
    <div className='space-y-3'>
      {items.map(item => (
        <div
          key={item.id}
          className='cursor-pointer hover:shadow-md transition-shadow border border-gray-200 rounded-lg bg-white'
          onClick={() => onItemClick?.(item)}
        >
          <div className='bg-[#F3F6F9] px-4 py-3 border-b border-gray-200 rounded-t-lg'>
            <div className='flex items-center justify-between'>
              <h3 className='font-semibold text-gray-900'>{item.title}</h3>
            </div>
          </div>

          <div className='p-4'>
            {/* Mobile: two-column sections */}
            <div className='grid grid-cols-2 gap-4 md:hidden'>
              {item.fields.map((field, idx) => (
                <div key={idx}>
                  <p className='text-xs text-gray-500'>{field.label}</p>
                  {field.badgeVariant ? (
                    <Badge
                      className={`text-xs ${badgeClassByVariant[field.badgeVariant]} ${field.className || ''}`.trim()}
                    >
                      {field.value}
                    </Badge>
                  ) : (
                    <p
                      className={`text-sm font-medium text-gray-900 ${field.className || ''}`.trim()}
                    >
                      {field.value}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {/* Desktop: single-row evenly distributed across columns */}
            <div
              className='hidden md:grid gap-6'
              style={{
                gridTemplateColumns: `repeat(${columns ?? item.fields.length}, minmax(0, 1fr))`,
              }}
            >
              {item.fields.map((field, idx) => (
                <div key={idx}>
                  <p className='text-xs text-gray-500'>{field.label}</p>
                  {field.badgeVariant ? (
                    <Badge
                      className={`text-xs ${badgeClassByVariant[field.badgeVariant]} ${field.className || ''}`.trim()}
                    >
                      {field.value}
                    </Badge>
                  ) : (
                    <p
                      className={`text-sm font-medium text-gray-900 ${field.className || ''}`.trim()}
                    >
                      {field.value}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
