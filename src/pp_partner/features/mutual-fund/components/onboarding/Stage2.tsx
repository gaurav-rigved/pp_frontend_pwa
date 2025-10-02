import { Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { StageProps } from '../../types/onboarding';

type Stage2Props = StageProps;

export default function Stage2({ data, onDataChange, onNext, onPrevious }: Stage2Props) {
  const handleInputChange = (field: keyof typeof data, value: string) => {
    onDataChange(field, value);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onDataChange('corporatePan', file);
    }
  };

  return (
    <Card className='bg-white shadow-sm rounded-2xl'>
      <CardContent className='py-8 px-6 md:px-8'>
        <div className='space-y-4'>
          {/* Stage Title */}
          <div>
            <h3 className='text-lg font-semibold text-slate-900 mb-2'>2 Upload your details</h3>
            <p className='text-sm text-slate-600 mb-6'>
              Upload required documents to verify the profile.
            </p>
          </div>

          {/* CIN Number */}
          <div>
            <Label htmlFor='cinNumber' className='text-sm font-medium'>
              CIN number *
            </Label>
            <Input
              id='cinNumber'
              value={data.cinNumber}
              onChange={e => handleInputChange('cinNumber', e.target.value)}
              className='mt-1'
              placeholder='U74999MH2016PTC281519'
            />
          </div>

          {/* Upload Corporate PAN */}
          <div>
            <Label className='text-sm font-medium'>Upload corporate PAN *</Label>
            <div className='mt-2 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors'>
              <Upload className='mx-auto h-8 w-8 text-gray-400 mb-2' />
              <p className='text-sm text-gray-600 mb-1'>
                Supported file formats are pdf/png/jpeg files
              </p>
              <p className='text-xs text-gray-500 mb-3'>Max File Size: 30MB</p>
              <label
                htmlFor='corporate-pan-upload'
                className='text-blue-600 hover:text-blue-700 cursor-pointer text-sm font-medium'
              >
                Browse file
              </label>
              <input
                id='corporate-pan-upload'
                type='file'
                accept='.pdf,.png,.jpeg,.jpg'
                onChange={handleFileUpload}
                className='hidden'
              />
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className='mt-6 flex justify-between'>
          <Button variant='outline' onClick={onPrevious} className='px-8 py-2'>
            Previous
          </Button>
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
