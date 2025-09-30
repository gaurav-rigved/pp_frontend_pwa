import React from 'react';
import { Button } from '@/components/ui/button';
import noClientImage from '@/assets/images/mf/no-client.png';

interface EmptyLeadsStateProps {
  onAddLead: () => void;
  onUploadBulk: () => void;
}

export default function LeadsEmptyState({
  onAddLead,
  onUploadBulk,
}: EmptyLeadsStateProps): React.ReactElement {
  return (
    <div className='rounded-lg border border-gray-200 bg-white p-6 sm:p-10'>
      <div className='flex min-h-[50vh] flex-col items-center justify-center text-center'>
        <div className='mb-6'>
          <img
            src={noClientImage}
            alt='No leads'
            className='mx-auto w-40 sm:w-48 h-auto opacity-70'
          />
        </div>

        <h1 className='text-lg font-semibold text-slate-900'>No lead added</h1>
        <p className='mt-2 max-w-xl text-sm text-slate-600'>
          Your earning journey starts here. Add your first loan lead to unlock high commissions
        </p>

        <div className='mt-6 flex items-center gap-3'>
          <Button variant='outline' className='border-blue-600 text-blue-600' onClick={onAddLead}>
            Add lead
          </Button>
          <Button className='bg-blue-600 text-white hover:bg-blue-700' onClick={onUploadBulk}>
            Upload bulk leads
          </Button>
        </div>
      </div>
    </div>
  );
}
