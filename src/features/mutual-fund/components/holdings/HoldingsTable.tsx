import { TrendingUp, TrendingDown } from 'lucide-react';

export interface Holding {
  id: string;
  fundName: string;
  currentValue: string;
  investedValue: string;
  totalUnits: string;
  folioNumber: string;
  unrealizedGainLoss: string;
  absoluteReturns: string;
  annualisedReturns: string;
  isPositive: boolean;
}

interface HoldingsTableProps {
  holdings: Holding[];
  onHoldingClick?: (holding: Holding) => void;
}

export default function HoldingsTable({ holdings, onHoldingClick }: HoldingsTableProps) {
  const handleHoldingClick = (holding: Holding) => {
    onHoldingClick?.(holding);
  };

  return (
    <div className='space-y-3'>
      {holdings.map(holding => (
        <div
          key={holding.id}
          className='cursor-pointer hover:shadow-md transition-shadow border border-gray-200 rounded-md bg-white'
          onClick={() => handleHoldingClick(holding)}
        >
          {/* Header with gray background */}
          <div className='bg-gray-50 px-3 sm:px-4 py-2 sm:py-3 border-b border-gray-200 rounded-t-md'>
            <div className='flex items-center justify-between'>
              <h3 className='font-semibold text-gray-900 text-sm sm:text-base truncate'>
                {holding.fundName}
              </h3>
            </div>
          </div>

          {/* Content area */}
          <div className='p-3 sm:p-4'>
            <div className='flex flex-wrap gap-4 sm:gap-6 overflow-x-auto'>
              <div className='min-w-[120px]'>
                <p className='text-xs text-gray-500'>Current value</p>
                <p className='text-sm font-medium text-gray-900'>{holding.currentValue}</p>
              </div>

              <div className='min-w-[120px]'>
                <p className='text-xs text-gray-500'>Invested value</p>
                <p className='text-sm font-medium text-gray-900'>{holding.investedValue}</p>
              </div>

              <div className='min-w-[100px]'>
                <p className='text-xs text-gray-500'>Total Units</p>
                <p className='text-sm font-medium text-gray-900'>{holding.totalUnits}</p>
              </div>

              <div className='min-w-[140px]'>
                <p className='text-xs text-gray-500'>Folio number</p>
                <p className='text-sm font-medium text-gray-900'>{holding.folioNumber}</p>
              </div>

              <div className='min-w-[140px]'>
                <p className='text-xs text-gray-500'>Unrealized gain/loss</p>
                <p
                  className={`text-sm font-medium ${holding.isPositive ? 'text-green-600' : 'text-red-600'}`}
                >
                  {holding.unrealizedGainLoss}
                </p>
              </div>

              <div className='min-w-[120px]'>
                <p className='text-xs text-gray-500'>Absolute returns</p>
                <div className='flex items-center gap-1'>
                  {holding.isPositive ? (
                    <TrendingUp className='h-3 w-3 text-green-600' />
                  ) : (
                    <TrendingDown className='h-3 w-3 text-red-600' />
                  )}
                  <p
                    className={`text-sm font-medium ${holding.isPositive ? 'text-green-600' : 'text-red-600'}`}
                  >
                    {holding.absoluteReturns}
                  </p>
                </div>
              </div>

              <div className='min-w-[140px]'>
                <p className='text-xs text-gray-500'>Annualised returns</p>
                <div className='flex items-center gap-1'>
                  {holding.isPositive ? (
                    <TrendingUp className='h-3 w-3 text-green-600' />
                  ) : (
                    <TrendingDown className='h-3 w-3 text-red-600' />
                  )}
                  <p
                    className={`text-sm font-medium ${holding.isPositive ? 'text-green-600' : 'text-red-600'}`}
                  >
                    {holding.annualisedReturns}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
