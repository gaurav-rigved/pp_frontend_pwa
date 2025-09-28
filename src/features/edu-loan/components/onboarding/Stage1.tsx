import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import type { StageProps } from '../../types/onboarding';

type Stage1Props = Omit<StageProps, 'onPrevious' | 'onComplete'>;

export default function Stage1({ data, onDataChange, onNext }: Stage1Props) {
  const handleInputChange = (field: keyof typeof data, value: string) => {
    onDataChange(field, value);
  };

  return (
    <Card className='bg-white shadow-sm rounded-2xl w-full'>
      <CardContent className='py-8 px-8'>
        <div className='space-y-6'>
          {/* 1. PAN details */}
          <div>
            <h3 className='text-lg font-semibold text-slate-900 mb-3'>1 PAN details</h3>
            <p className='text-slate-600 mb-6'>Please provide your PAN details.</p>

            {/* Partner Type Selection */}
            <Label className='text-sm font-medium text-slate-700 mb-3 block'>Partner type</Label>
            <div className='mb-6'>
              <RadioGroup
                value={data.partnerType}
                onValueChange={value => handleInputChange('partnerType', value)}
                className='flex gap-6'
              >
                <label
                  htmlFor='individual'
                  className='flex items-center gap-3 px-4 py-3 border border-slate-200 rounded-lg bg-white flex-1'
                >
                  <RadioGroupItem value='individual' id='individual' />
                  <span className='font-medium text-slate-800'>Individual</span>
                </label>
                <label
                  htmlFor='corporate'
                  className='flex items-center gap-3 px-4 py-3 border border-slate-200 rounded-lg bg-white flex-1'
                >
                  <RadioGroupItem value='corporate' id='corporate' />
                  <span className='font-medium text-slate-800'>Corporate</span>
                </label>
              </RadioGroup>
            </div>

            {/* PAN Number Input */}
            <div>
              <Label htmlFor='panNumber' className='text-sm font-medium text-slate-700'>
                PAN number *
              </Label>
              <Input
                id='panNumber'
                value={data.panNumber}
                onChange={e => handleInputChange('panNumber', e.target.value)}
                className='mt-2 border-2 border-slate-300 focus:border-[var(--ef-primary)]'
                placeholder='GOLCA0007P'
              />
            </div>
          </div>
        </div>

        {/* Continue Button */}
        <div className='mt-6 flex justify-end'>
          <Button
            onClick={onNext}
            className='bg-[var(--ef-primary)] hover:bg-[var(--ef-primary)]/90 px-8 py-2'
          >
            Continue
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
