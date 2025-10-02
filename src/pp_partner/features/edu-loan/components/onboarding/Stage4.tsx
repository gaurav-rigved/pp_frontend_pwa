import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import type { StageProps } from '../../types/onboarding';

interface Stage4Props extends StageProps {
  onComplete: () => void;
}

export default function Stage4({ data, onDataChange, onComplete }: Stage4Props) {
  const handleCheckboxChange = (field: keyof typeof data, checked: boolean) => {
    onDataChange(field, checked);
  };

  return (
    <Card className='bg-white shadow-sm rounded-2xl w-full'>
      <CardContent className='py-8 px-8'>
        <div className='space-y-6'>
          {/* Stage Title */}
          <div className='flex items-center gap-4'>
            <div className='w-8 h-8 bg-[var(--ef-primary)] text-white rounded-full flex items-center justify-center font-bold'>
              4
            </div>
            <div>
              <h3 className='text-lg font-semibold text-slate-900'>Partner agreement</h3>
              <p className='text-slate-600'>
                Please read the agreement before checking the box to agree.
              </p>
            </div>
          </div>

          {/* Agreement Content */}
          <div className='bg-slate-50 rounded-xl p-6'>
            <div className='space-y-4 text-slate-700 leading-relaxed'>
              <p>
                This agreement ("Agreement") sets forth the terms and conditions governing your role
                as a Mutual Funds Distributor (MFD) for a specified AMC/Platform. By accepting, you
                agree to distribute mutual fund products as per SEBI/AMFI regulations, including
                adhering to the Code of Conduct for MFDs, ensuring KYC compliance for clients, and
                maintaining the confidentiality of information.
              </p>

              <p>
                This Agreement also outlines the commission structure, responsibilities regarding
                investor grievances, and the terms of termination. Your valid AMFI Registration
                Number (ARN) and compliance with all applicable laws are mandatory for conducting
                business under this Agreement.
              </p>
            </div>
          </div>

          {/* Agreement Checkbox */}
          <div className='flex items-start space-x-3'>
            <Checkbox
              id='agreementAccepted'
              checked={data.agreementAccepted || false}
              onCheckedChange={checked =>
                handleCheckboxChange('agreementAccepted', checked as boolean)
              }
              className='mt-1'
            />
            <Label htmlFor='agreementAccepted' className='text-slate-700 leading-relaxed'>
              I agree to the terms & conditions
            </Label>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className='mt-6 flex justify-end'>
          <Button
            onClick={onComplete}
            disabled={!data.agreementAccepted}
            className='bg-[var(--ef-primary)] hover:bg-[var(--ef-primary)]/90 px-8 py-2 disabled:opacity-50'
          >
            Continue
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
