import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ChevronDown } from 'lucide-react';

interface AdditionalDetailsProps {
  isExpanded: boolean;
  onToggle: () => void;
}

export default function AdditionalDetails({ isExpanded, onToggle }: AdditionalDetailsProps) {
  return (
    <Card className='border border-gray-200'>
      <CardContent className='p-2'>
        <div className='flex items-center justify-between'>
          <h3 className='text-sm font-medium text-gray-900'>Additional client details</h3>
          <Button
            variant='ghost'
            size='sm'
            onClick={onToggle}
            className='text-gray-500 hover:text-gray-700 h-5 w-5 p-0'
          >
            <ChevronDown
              className={`h-3 w-3 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
            />
          </Button>
        </div>

        {isExpanded && (
          <div className='mt-2 p-2 bg-gray-50 rounded-lg'>
            <p className='text-xs text-gray-600'>
              Additional client information will be displayed here.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
