import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import aadhaarImg from '@/assets/images/landing/aadhar.png';
import type { StageProps } from '../../types/onboarding';

type Stage2Props = StageProps;

export default function Stage2({ onNext, onPrevious }: Stage2Props) {
  return (
    <Card className='bg-white shadow-sm rounded-2xl w-full'>
      <CardContent className='py-6 px-6'>
        <div className='space-y-6'>
          {/* Header */}
          <div>
            <h3 className='text-lg font-semibold text-slate-900 mb-2'>Verify your aadhaar</h3>
            <p className='text-sm text-slate-600'>
              Help us secure your account. We use an Indian government platform Digilocker for this
              verification.
            </p>
          </div>

          {/* Aadhaar Card Illustration */}
          <div className='flex justify-center'>
            <img
              src={aadhaarImg}
              alt='Aadhaar card sample'
              className='max-w-xs w-full rounded-xl shadow-sm'
            />
          </div>

          {/* Guidelines */}
          <div>
            <h4 className='text-sm font-medium text-slate-700 mb-2'>Guidelines</h4>
            <p className='text-sm text-slate-600'>
              You will need your aadhaar number and phone number for Digilocker aadhaar
              verification.
            </p>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className='mt-4 flex justify-between'>
          <Button variant='outline' onClick={onPrevious} className='px-6 py-2'>
            Previous
          </Button>
          <Button
            onClick={onNext}
            className='bg-[var(--ef-primary)] hover:bg-[var(--ef-primary)]/90 px-6 py-2'
          >
            Continue
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
