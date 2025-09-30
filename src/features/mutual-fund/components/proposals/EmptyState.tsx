import React from 'react';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import noProposalImage from '@/assets/images/mf/no-proposal.png';

interface EmptyStateProps {
  onCreate?: () => void;
}

export default function ProposalsEmptyState({ onCreate }: EmptyStateProps): React.ReactElement {
  return (
    <div className='flex flex-col items-center justify-center py-16 px-4'>
      <div className='mb-6'>
        <img src={noProposalImage} alt='No proposals' className='w-24 h-24 mx-auto opacity-60' />
      </div>

      <h3 className='text-lg font-semibold text-gray-900 mb-3'>No proposal created yet</h3>

      <p className='text-gray-600 text-center mb-8 max-w-md'>
        Create personalised One-time or SIP proposals with multiple funds. Share them with your
        clients effortlessly.
      </p>

      <Button onClick={onCreate} className='bg-blue-600 text-white hover:bg-blue-700 px-6 py-2'>
        <Plus className='h-4 w-4 mr-2' />
        Create a proposal
      </Button>
    </div>
  );
}
