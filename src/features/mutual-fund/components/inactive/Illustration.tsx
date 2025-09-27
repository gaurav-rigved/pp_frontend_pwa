import walletIcon from '@/assets/Wallet.png';

export default function Illustration() {
  return (
    <div className='flex justify-center lg:justify-end'>
      <div className='relative'>
        <div className='w-20 h-20 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center shadow-md'>
          <img src={walletIcon} alt='Wallet Icon' className='w-12 h-12 object-contain' />
        </div>
        {/* Arrow pointing up */}
        <div className='absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center'>
          <svg className='w-3 h-3 text-white' fill='currentColor' viewBox='0 0 20 20'>
            <path
              fillRule='evenodd'
              d='M5.293 7.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L6.707 7.707a1 1 0 01-1.414 0z'
              clipRule='evenodd'
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
