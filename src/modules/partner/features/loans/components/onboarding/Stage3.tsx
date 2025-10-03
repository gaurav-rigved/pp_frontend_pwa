import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import QRCode from 'react-qr-code';
import paymentAppsIcon from '@/assets/images/landing/payment_apps_icon.png';
import type { StageProps } from '../../types/onboarding';

type Stage3Props = StageProps;

export default function Stage3({ data, onDataChange, onNext, onPrevious }: Stage3Props) {
  // UPI Payment URL
  const upiPaymentUrl = 'upi://pay?pa=9833293260@ybl&pn=hasan%20Khan&am=11&cu=INR';
  const [showManualBankDetailsModal, setShowManualBankDetailsModal] = useState(false);
  const [showBankVerificationSummary, setShowBankVerificationSummary] = useState(false);
  const [confirmAccountNumber, setConfirmAccountNumber] = useState('');
  const [validationErrors, setValidationErrors] = useState<{
    accountNumber?: string;
    confirmAccountNumber?: string;
    ifscCode?: string;
  }>({});

  const validateBankDetails = () => {
    const errors: typeof validationErrors = {};

    if (!data.accountNumber) {
      errors.accountNumber = 'Account number is required';
    }

    if (!confirmAccountNumber) {
      errors.confirmAccountNumber = 'Please confirm your account number';
    } else if (data.accountNumber !== confirmAccountNumber) {
      errors.confirmAccountNumber = 'Account numbers do not match';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleManualBankDetailsSubmit = () => {
    if (validateBankDetails()) {
      onDataChange('bankAccountVerified', true);
      setShowManualBankDetailsModal(false);
      setShowBankVerificationSummary(true);
      setConfirmAccountNumber('');
      setValidationErrors({});
    }
  };

  const handleChangeBankDetails = () => {
    setShowBankVerificationSummary(false);
    setShowManualBankDetailsModal(true);
  };

  return (
    <Card className='bg-white shadow-sm rounded-2xl w-full'>
      <CardContent className='py-6 px-6'>
        <div className='space-y-4'>
          {/* Stage Title */}
          <div className='flex items-center gap-4'>
            <div className='w-8 h-8 bg-[var(--ef-primary)] text-white rounded-full flex items-center justify-center font-bold text-sm'>
              3
            </div>
            <div>
              <h3 className='text-lg font-semibold text-slate-900'>Verify your bank account</h3>
              <p className='text-slate-600'>
                Your commissions will be securely credited to this account.
              </p>
            </div>
          </div>

          {/* Content Section */}
          <div>
            {showBankVerificationSummary ? (
              /* Bank Verification Summary */
              <div className='bg-white rounded-lg p-6 border border-gray-100'>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                  {/* Left Column */}
                  <div className='space-y-4'>
                    <div>
                      <p className='text-sm text-slate-600 mb-2'>Bank name:</p>
                      <p className='font-semibold text-slate-900'>
                        {data.bankName || 'Bank of Baroda'}
                      </p>
                    </div>
                    <div>
                      <p className='text-sm text-slate-600 mb-2'>IFSC code:</p>
                      <p className='font-semibold text-slate-900'>
                        {data.ifscCode || 'BARBODBBANE'}
                      </p>
                    </div>
                    <div>
                      <p className='text-sm text-slate-600 mb-2'>Account type:</p>
                      <p className='font-semibold text-slate-900'>
                        {data.accountType || 'Savings'}
                      </p>
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className='space-y-4'>
                    <div>
                      <p className='text-sm text-slate-600 mb-2'>Account holder</p>
                      <p className='font-semibold text-slate-900'>Yash Anand Gupta</p>
                    </div>
                    <div>
                      <p className='text-sm text-slate-600 mb-2'>Account number:</p>
                      <p className='font-semibold text-slate-900'>
                        {data.accountNumber || '108764564599'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* UPI Payment Section - Compact Figma design */
              <div className='bg-white rounded-lg p-4 border border-gray-100'>
                <div className='space-y-4'>
                  {/* Payment Amount */}
                  <div className='text-lg font-semibold text-slate-900'>Pay ₹1.00</div>

                  {/* UPI Instructions */}
                  <div className='space-y-3'>
                    <p className='text-sm text-slate-600'>Scan QR code with any UPI app</p>

                    {/* UPI App Logos - Left aligned */}
                    <div className='flex gap-2'>
                      <img
                        src={paymentAppsIcon}
                        alt='UPI Payment Apps'
                        className='h-5 w-auto object-contain'
                      />
                    </div>

                    {/* QR Code - Left aligned, smaller size */}
                    <div className='flex'>
                      <div className='w-24 h-24 bg-white rounded-lg flex items-center justify-center border-2 border-gray-200 p-1'>
                        <QRCode
                          value={upiPaymentUrl}
                          size={90}
                          style={{ height: 'auto', maxWidth: '100%', width: '100%' }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Alternative Option */}
                  <div className='pt-1'>
                    <p className='text-sm text-slate-600'>
                      Don't have UPI?{' '}
                      <button
                        onClick={() => setShowManualBankDetailsModal(true)}
                        className='text-[var(--ef-primary)] hover:underline font-medium'
                      >
                        Add bank details manually
                      </button>
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className='mt-4 flex flex-col sm:flex-row justify-between gap-3'>
          {showBankVerificationSummary ? (
            /* Bank Verification Summary Buttons */
            <>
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
                  onClick={handleChangeBankDetails}
                  className='px-6 py-2 text-slate-600 border-slate-300 hover:bg-slate-50 flex-1 sm:flex-none'
                >
                  Change
                </Button>
                <Button
                  onClick={onNext}
                  className='bg-[var(--ef-primary)] hover:bg-[var(--ef-primary)]/90 px-6 py-2 text-white flex-1 sm:flex-none'
                >
                  Continue
                </Button>
              </div>
            </>
          ) : (
            /* UPI Payment Buttons - Matching the image layout */
            <>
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
            </>
          )}
        </div>
      </CardContent>

      {/* Manual Bank Details Modal */}
      <Dialog open={showManualBankDetailsModal} onOpenChange={setShowManualBankDetailsModal}>
        <DialogContent className='sm:max-w-[500px] bg-white p-6 rounded-lg shadow-lg'>
          <DialogHeader>
            <DialogTitle className='text-xl font-bold text-slate-900'>Add bank details</DialogTitle>
            <DialogDescription className='text-sm text-slate-600'>
              Your commissions will be securely credited to this account.
            </DialogDescription>
          </DialogHeader>
          <div className='space-y-6 py-4'>
            <div className='space-y-2'>
              <Label htmlFor='accountNumber' className='text-sm font-medium text-slate-700'>
                Account number *
              </Label>
              <Input
                id='accountNumber'
                value={data.accountNumber || ''}
                onChange={e => {
                  onDataChange('accountNumber', e.target.value);
                  // Clear error when user starts typing
                  if (validationErrors.accountNumber) {
                    setValidationErrors(prev => ({ ...prev, accountNumber: undefined }));
                  }
                }}
                placeholder='376458264599'
                className={`border-2 ${validationErrors.accountNumber ? 'border-red-500' : 'border-slate-300 focus:border-[var(--ef-primary)]'}`}
              />
              {validationErrors.accountNumber && (
                <p className='text-sm text-red-600'>{validationErrors.accountNumber}</p>
              )}
            </div>

            <div className='space-y-2'>
              <Label htmlFor='confirmAccountNumber' className='text-sm font-medium text-slate-700'>
                Confirm account number *
              </Label>
              <Input
                id='confirmAccountNumber'
                value={confirmAccountNumber}
                onChange={e => {
                  setConfirmAccountNumber(e.target.value);
                  // Clear error when user starts typing
                  if (validationErrors.confirmAccountNumber) {
                    setValidationErrors(prev => ({ ...prev, confirmAccountNumber: undefined }));
                  }
                }}
                placeholder='376458264599'
                className={`border-2 ${validationErrors.confirmAccountNumber ? 'border-red-500' : 'border-slate-300 focus:border-[var(--ef-primary)]'}`}
              />
              {validationErrors.confirmAccountNumber && (
                <p className='text-sm text-red-600'>{validationErrors.confirmAccountNumber}</p>
              )}
            </div>

            <div className='space-y-2'>
              <Label htmlFor='ifscCode' className='text-sm font-medium text-slate-700'>
                IFSC code *
              </Label>
              <Input
                id='ifscCode'
                value={data.ifscCode || ''}
                onChange={e => {
                  onDataChange('ifscCode', e.target.value.toUpperCase());
                  // Clear error when user starts typing
                  if (validationErrors.ifscCode) {
                    setValidationErrors(prev => ({ ...prev, ifscCode: undefined }));
                  }
                }}
                placeholder='SBIN000005'
                className={`border-2 ${validationErrors.ifscCode ? 'border-red-500' : 'border-slate-300 focus:border-[var(--ef-primary)]'}`}
                maxLength={11}
              />
              {validationErrors.ifscCode && (
                <p className='text-sm text-red-600'>{validationErrors.ifscCode}</p>
              )}
            </div>
          </div>

          <DialogFooter className='flex gap-3'>
            <Button
              variant='outline'
              onClick={() => {
                setShowManualBankDetailsModal(false);
                setConfirmAccountNumber('');
                setValidationErrors({});
              }}
              className='px-6 py-2'
            >
              Cancel
            </Button>
            <Button
              onClick={handleManualBankDetailsSubmit}
              className='bg-[var(--ef-primary)] hover:bg-[var(--ef-primary)]/90 px-6 py-2'
            >
              Verify now
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
