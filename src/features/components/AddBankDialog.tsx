import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import PaymentIcons from '@/assets/images/landing/payment_apps_icon.png';
import QRCode from 'react-qr-code';
export function AddBankDialog() {
  const [open, setOpen] = useState(false);
  const qrLink = 'https://www.google.com';

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size='sm'
          variant='outline'
          className='h-9 rounded-md border-2 border-[var(--ef-secondary)] bg-transparent text-[var(--ef-secondary)] hover:bg-blue-50'
        >
          Add bank
        </Button>
      </DialogTrigger>
      <DialogContent className='sm:max-w-md rounded-2xl'>
        <DialogHeader>
          <DialogTitle className='text-slate-900'>Add bank details</DialogTitle>
          <DialogDescription className='text-center text-sm text-slate-600'>
            Your commissions will be securely credited to this account.
          </DialogDescription>
        </DialogHeader>
        {/* Desktop/tablet: show QR flow */}
        <div className='hidden space-y-5 py-2 text-center sm:block'>
          <p className='text-[16px] font-semibold text-slate-900'>Pay ₹1.00</p>
          <div className='mx-auto inline-flex items-center justify-center gap-2 whitespace-nowrap'>
            <p className='m-0 text-sm text-slate-600'>Scan QR code with any UPI app</p>
            <img
              src={PaymentIcons}
              alt='Payment Icons'
              className='h-5 w-auto object-contain opacity-90'
            />
          </div>
          <div className='mx-auto w-56 rounded-lg bg-white p-2 shadow-sm'>
            <QRCode value={qrLink} size={256} style={{ width: '100%', height: 'auto' }} />
          </div>
          <p className='text-xs text-slate-600'>
            Don't have UPI?{' '}
            <button className='text-[var(--ef-secondary)] underline'>
              Add bank details manually
            </button>
          </p>
        </div>
        {/* Mobile: show redirect button instead of QR */}
        <div className='space-y-5 py-2 text-center sm:hidden'>
          <p className='text-[16px] font-semibold text-slate-900'>Pay ₹1.00</p>
          <p className='text-sm text-slate-600'>Use any UPI app to verify your account.</p>
          <div className='flex items-center justify-center gap-2 opacity-80'>
            <img src={PaymentIcons} alt='Payment Icons' className='h-6 w-auto object-contain' />
          </div>
          <a href={qrLink} target='_blank' rel='noreferrer'>
            <Button
              size='sm'
              className='h-9 rounded-md bg-[var(--ef-secondary)] text-white hover:bg-blue-700'
            >
              Select UPI app
            </Button>
          </a>
          <p className='text-xs text-slate-600'>
            Don't have UPI?{' '}
            <button className='text-[var(--ef-secondary)] underline'>
              Add bank details manually
            </button>
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
