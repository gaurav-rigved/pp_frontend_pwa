import React from 'react';
import { Construction, Clock } from 'lucide-react';

interface ComingSoonProps {
  featureName?: string;
}

const ComingSoon: React.FC<ComingSoonProps> = ({ featureName = 'Loan Applicants' }) => {
  return (
    <div className='min-h-screen bg-[#f9faff] flex items-center justify-center'>
      <div className='max-w-md mx-auto text-center px-6'>
        {/* Icon */}
        <div className='mb-8'>
          <div className='mx-auto w-20 h-20 bg-[#ecf5ff] rounded-full flex items-center justify-center'>
            <Construction className='w-10 h-10 text-[#2f52eb]' />
          </div>
        </div>

        {/* Title */}
        <h1 className='text-2xl font-semibold text-[#131727] mb-4'>This Feature Coming Soon</h1>

        {/* Description */}
        <p className='text-[#5d5f66] mb-8 leading-relaxed'>
          The {featureName} feature is currently under development. We're working hard to bring you
          this functionality soon.
        </p>

        {/* Status indicator */}
        <div className='flex items-center justify-center gap-2 text-[#7c7e84]'>
          <Clock className='w-4 h-4' />
          <span className='text-sm'>Stay tuned for updates</span>
        </div>

        {/* Optional: Add a subtle animation */}
        <div className='mt-8'>
          <div className='inline-flex items-center gap-2 text-[#2f52eb] text-sm font-medium'>
            <div className='w-2 h-2 bg-[#2f52eb] rounded-full animate-pulse'></div>
            <span>In Development</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComingSoon;
