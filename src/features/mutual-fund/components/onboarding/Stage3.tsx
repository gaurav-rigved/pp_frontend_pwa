import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import QRCode from 'react-qr-code';
import paymentAppsIcon from '@/assets/images/landing/payment_apps_icon.png';
import type { StageProps } from '../../types/onboarding';

type Stage3Props = StageProps;

export default function Stage3({ onNext, onPrevious }: Omit<Stage3Props, 'data' | 'onDataChange'>) {
  // UPI Payment URL
  const upiPaymentUrl = 'upi://pay?pa=9833293260@ybl&pn=hasan%20Khan&am=11&cu=INR';

  return (
    <Card className='bg-white shadow-sm rounded-2xl'>
      <CardContent className='py-6 px-6 md:px-8'>
        <div className='space-y-4'>
          {/* Stage Title */}
          <div className='flex items-center gap-3'>
            <div className='w-8 h-8 bg-[var(--ef-primary)] text-white rounded-full flex items-center justify-center font-bold text-sm'>
              3
            </div>
            <div>
              <h3 className='text-lg font-semibold text-slate-900'>Verify your bank account</h3>
              <p className='text-sm text-slate-600'>
                Your commissions will be securely credited to this account.
              </p>
            </div>
          </div>

          {/* Payment Section */}
          <div className='bg-white rounded-lg p-4 border border-gray-100'>
            <div className='text-center space-y-3'>
              {/* Payment Amount */}
              <div className='text-xl font-semibold text-slate-900'>Pay ₹11.00</div>

              {/* UPI Instructions */}
              <div className='space-y-3'>
                <p className='text-sm text-slate-600'>Scan QR code with any UPI app</p>

                {/* UPI App Logos */}
                <div className='flex justify-center gap-2'>
                  <img
                    src={paymentAppsIcon}
                    alt='UPI Payment Apps'
                    className='h-6 w-auto object-contain'
                  />
                </div>

                {/* QR Code - Desktop */}
                <div className='hidden md:flex justify-center'>
                  <div className='w-36 h-36 bg-white rounded-lg flex items-center justify-center border-2 border-gray-200 p-2'>
                    <QRCode
                      value={upiPaymentUrl}
                      size={140}
                      style={{ height: 'auto', maxWidth: '100%', width: '100%' }}
                    />
                  </div>
                </div>

                {/* Mobile UPI Button */}
                <div className='md:hidden'>
                  <Button className='bg-[var(--ef-primary)] hover:bg-[var(--ef-primary)]/90 text-white px-6 py-2'>
                    Select UPI app
                  </Button>
                </div>
              </div>

              {/* Alternative Option */}
              <div className='pt-1'>
                <p className='text-sm text-slate-600'>
                  Don't have UPI?{' '}
                  <button className='text-[var(--ef-primary)] hover:underline font-medium'>
                    Add bank details manually
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className='mt-6 flex flex-col sm:flex-row justify-between gap-3'>
          <Button
            variant='outline'
            onClick={onPrevious}
            className='px-6 py-2 text-slate-600 border-slate-300 hover:bg-slate-50 order-2 sm:order-1'
          >
            Previous
          </Button>
          <div className='flex gap-3 order-1 sm:order-2'>
            <Button
              variant='outline'
              className='px-6 py-2 text-slate-600 border-slate-300 hover:bg-slate-50 flex-1 sm:flex-none'
            >
              Skip
            </Button>
            <Button
              onClick={onNext}
              className='bg-[var(--ef-primary)] hover:bg-[var(--ef-primary)]/90 px-6 py-2 text-white flex-1 sm:flex-none'
            >
              Continue
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
