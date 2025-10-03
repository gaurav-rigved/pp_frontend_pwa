import { AlertTriangle } from 'lucide-react';

export default function AlertBanner() {
  return (
    <div className='mx-auto max-w-screen-2xl px-4 sm:px-6 mb-4'>
      <div className='flex items-center gap-3 rounded-lg bg-orange-50 border border-orange-200 p-3'>
        <AlertTriangle className='h-4 w-4 text-orange-500 flex-shrink-0' />
        <p className='text-sm text-orange-800'>
          Complete your education loan empanelment to start earning high commissions.
        </p>
      </div>
    </div>
  );
}
