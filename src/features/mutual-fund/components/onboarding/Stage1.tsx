import { Upload } from 'lucide-react';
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

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onDataChange('arnCertificate', file);
    }
  };

  return (
    <Card className='bg-white shadow-sm rounded-2xl'>
      <CardContent className='py-8 px-6 md:px-8'>
        <div className='space-y-4'>
          {/* 1. Partner type */}
          <div>
            <h3 className='text-lg font-semibold text-slate-900 mb-2'>1 Partner type</h3>
            <p className='text-sm text-slate-600 mb-4'>Select your partner type based on PAN</p>

            <RadioGroup
              value={data.partnerType}
              onValueChange={value => handleInputChange('partnerType', value)}
              className='flex flex-col gap-3 md:flex-row md:gap-6'
            >
              <label
                htmlFor='individual'
                className='flex w-full md:w-1/3 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm'
              >
                <RadioGroupItem value='individual' id='individual' />
                <span className='font-medium text-slate-800'>Individual</span>
              </label>
              <label
                htmlFor='corporate'
                className='flex w-full md:w-1/3 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm'
              >
                <RadioGroupItem value='corporate' id='corporate' />
                <span className='font-medium text-slate-800'>Corporate</span>
              </label>
              <label
                htmlFor='huf'
                className='flex w-full md:w-1/3 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm'
              >
                <RadioGroupItem value='huf' id='huf' />
                <span className='font-medium text-slate-800'>HUF</span>
              </label>
            </RadioGroup>
          </div>

          {/* 2. PAN & ARN Details */}
          <div>
            <h3 className='text-lg font-semibold text-slate-900 mb-4'>PAN & ARN Details</h3>

            <div className='grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5'>
              <div>
                <Label htmlFor='panNumber' className='text-sm font-medium'>
                  PAN number *
                </Label>
                <Input
                  id='panNumber'
                  value={data.panNumber}
                  onChange={e => handleInputChange('panNumber', e.target.value)}
                  className='mt-1'
                />
              </div>

              <div>
                <Label htmlFor='arnNumber' className='text-sm font-medium'>
                  ARN number *
                </Label>
                <Input
                  id='arnNumber'
                  value={data.arnNumber}
                  onChange={e => handleInputChange('arnNumber', e.target.value)}
                  className='mt-1'
                />
              </div>

              <div>
                <Label htmlFor='euin' className='text-sm font-medium'>
                  EUIN *
                </Label>
                <Input
                  id='euin'
                  value={data.euin}
                  onChange={e => handleInputChange('euin', e.target.value)}
                  className='mt-1'
                />
              </div>

              <div>
                <Label htmlFor='arnHolderName' className='text-sm font-medium'>
                  ARN holder name *
                </Label>
                <Input
                  id='arnHolderName'
                  value={data.arnHolderName}
                  onChange={e => handleInputChange('arnHolderName', e.target.value)}
                  className='mt-1'
                />
              </div>

              <div>
                <Label htmlFor='mobileNumber' className='text-sm font-medium'>
                  Mobile number *
                </Label>
                <Input
                  id='mobileNumber'
                  value={data.mobileNumber}
                  onChange={e => handleInputChange('mobileNumber', e.target.value)}
                  className='mt-1'
                />
                <p className='text-xs text-slate-500 mt-1'>Mobile no. should be KYD registered</p>
              </div>

              <div>
                <Label htmlFor='emailId' className='text-sm font-medium'>
                  Email ID *
                </Label>
                <Input
                  id='emailId'
                  type='email'
                  value={data.emailId}
                  onChange={e => handleInputChange('emailId', e.target.value)}
                  className='mt-1'
                />
                <p className='text-xs text-slate-500 mt-1'>Email ID should be KYD registered</p>
              </div>
            </div>

            {/* File Upload */}
            <div className='mt-5'>
              <Label className='text-sm font-medium'>Upload ARN certificate *</Label>
              <div className='mt-2 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors'>
                <Upload className='mx-auto h-8 w-8 text-gray-400 mb-2' />
                <p className='text-sm text-gray-600 mb-1'>
                  Supported file formats .avi .pdf .png .jpeg .xlsx
                </p>
                <p className='text-xs text-gray-500 mb-3'>Max File Size: 30MB</p>
                <label
                  htmlFor='file-upload'
                  className='text-blue-600 hover:text-blue-700 cursor-pointer text-sm font-medium'
                >
                  Browse file
                </label>
                <input
                  id='file-upload'
                  type='file'
                  accept='.avi,.pdf,.png,.jpeg,.jpg,.xlsx'
                  onChange={handleFileUpload}
                  className='hidden'
                />
              </div>
            </div>
          </div>

          {/* 3. Authorised signatory details */}
          <div>
            <h3 className='text-lg font-semibold text-slate-900 mb-4'>
              Authorised signatory details
            </h3>

            <div className='grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5'>
              <div>
                <Label htmlFor='authorizedName' className='text-sm font-medium'>
                  Name *
                </Label>
                <Input
                  id='authorizedName'
                  value={data.authorizedName}
                  onChange={e => handleInputChange('authorizedName', e.target.value)}
                  className='mt-1'
                />
              </div>

              <div>
                <Label htmlFor='authorizedMobile' className='text-sm font-medium'>
                  Mobile number *
                </Label>
                <Input
                  id='authorizedMobile'
                  value={data.authorizedMobile}
                  onChange={e => handleInputChange('authorizedMobile', e.target.value)}
                  className='mt-1'
                />
              </div>

              <div className='md:col-span-2'>
                <Label htmlFor='authorizedEmail' className='text-sm font-medium'>
                  Email ID *
                </Label>
                <Input
                  id='authorizedEmail'
                  type='email'
                  value={data.authorizedEmail}
                  onChange={e => handleInputChange('authorizedEmail', e.target.value)}
                  className='mt-1'
                />
              </div>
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
