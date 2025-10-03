import React from 'react';
import { Wallet } from 'lucide-react';

interface SummaryCard {
  label: string;
  value: string;
}

interface SummaryCardsProps {
  items: SummaryCard[];
}

export default function SummaryCards({ items }: SummaryCardsProps): React.ReactElement {
  return (
    <div className='mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3'>
      {items.map((metric, idx) => (
        <div key={idx} className='rounded-lg border border-gray-200 bg-white p-4'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-sm text-gray-600'>{metric.label}</p>
              <p className='text-xl font-semibold text-gray-900'>{metric.value}</p>
            </div>
            <div className='rounded-full bg-green-100 p-2'>
              <Wallet className='h-4 w-4 text-green-600' />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
