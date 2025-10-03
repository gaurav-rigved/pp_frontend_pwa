import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

export type MonthYear = { month: number; year: number };

interface MonthRangePickerProps {
  from: MonthYear | null;
  to: MonthYear | null;
  onApply: (from: MonthYear, to: MonthYear) => void;
  placeholder?: string;
  className?: string;
}

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export function MonthRangePicker({
  from,
  to,
  onApply,
  placeholder = 'Select month',
  className = '',
}: MonthRangePickerProps): React.ReactElement {
  const today = new Date();
  const [year, setYear] = useState<number>(from?.year ?? to?.year ?? today.getFullYear());
  const [tempFrom, setTempFrom] = useState<MonthYear | null>(from);
  const [tempTo, setTempTo] = useState<MonthYear | null>(to);

  const monthIndex = (v: MonthYear) => v.year * 12 + v.month;

  const formatLabel = (f: MonthYear | null, t: MonthYear | null) => {
    if (!f || !t) return placeholder;
    return `${MONTHS[f.month].slice(0, 3)} ${String(f.year).slice(-2)} to ${MONTHS[t.month].slice(0, 3)} ${String(t.year).slice(-2)}`;
  };

  const handlePick = (m: number) => {
    const pick: MonthYear = { month: m, year };
    if (!tempFrom || (tempFrom && tempTo)) {
      setTempFrom(pick);
      setTempTo(null);
    } else if (!tempTo) {
      if (monthIndex(pick) < monthIndex(tempFrom)) {
        setTempTo(tempFrom);
        setTempFrom(pick);
      } else {
        setTempTo(pick);
      }
    }
  };

  const handleCancel = () => {
    setTempFrom(from);
    setTempTo(to);
  };

  const handleApply = () => {
    if (tempFrom && tempTo) {
      onApply(tempFrom, tempTo);
    }
  };

  // Update temp values when props change
  React.useEffect(() => {
    setTempFrom(from);
    setTempTo(to);
  }, [from, to]);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant='outline' size='sm' className={`h-8 ${className}`}>
          <Calendar className='h-4 w-4 mr-2 text-gray-600' />
          {formatLabel(from, to)}
        </Button>
      </PopoverTrigger>
      <PopoverContent className='w-80'>
        <div className='flex items-center justify-between pb-2'>
          <Button
            variant='ghost'
            size='sm'
            className='h-8 w-8 p-0'
            onClick={() => setYear(y => y - 1)}
          >
            <ChevronLeft className='h-4 w-4' />
          </Button>
          <span className='text-sm font-medium'>{year}</span>
          <Button
            variant='ghost'
            size='sm'
            className='h-8 w-8 p-0'
            onClick={() => setYear(y => y + 1)}
          >
            <ChevronRight className='h-4 w-4' />
          </Button>
        </div>
        <div className='grid grid-cols-3 gap-2 mb-3'>
          {MONTHS.map((month, idx) => {
            const current = { month: idx, year } as MonthYear;
            const isSelected =
              !!tempFrom &&
              !!tempTo &&
              monthIndex(current) >= monthIndex(tempFrom) &&
              monthIndex(current) <= monthIndex(tempTo);

            return (
              <Button
                key={month}
                variant={isSelected ? 'default' : 'outline'}
                size='sm'
                className='justify-center'
                onClick={() => handlePick(idx)}
              >
                {month}
              </Button>
            );
          })}
        </div>
        <div className='flex items-center justify-between'>
          <Button variant='outline' size='sm' onClick={handleCancel}>
            Cancel
          </Button>
          <Button size='sm' onClick={handleApply} disabled={!tempFrom || !tempTo}>
            Select
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
