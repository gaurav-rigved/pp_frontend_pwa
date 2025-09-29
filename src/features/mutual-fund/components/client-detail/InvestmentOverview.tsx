import { Card, CardContent } from '@/components/ui/card';
import { TrendingUp } from 'lucide-react';

interface InvestmentOverviewProps {
  metrics: {
    currentValue: string;
    investedValue: string;
    activeSips: string;
    sipValue: string;
    xirr: string;
    absoluteReturns: string;
  };
}

export default function InvestmentOverview({ metrics }: InvestmentOverviewProps) {
  return (
    <div className='space-y-4'>
      <h3 className='text-lg font-medium text-gray-900'>Investment overview</h3>

      <div className='grid grid-cols-1 gap-4 sm:grid-cols-3'>
        {/* Current Value */}
        <Card className='bg-white border border-gray-200 shadow-sm'>
          <CardContent className='p-4'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-sm text-gray-500 mb-1'>Current value</p>
                <p className='text-xl font-semibold text-gray-900'>{metrics.currentValue}</p>
              </div>
              <TrendingUp className='h-6 w-6 text-green-600' />
            </div>
          </CardContent>
        </Card>

        {/* Invested Value */}
        <Card className='bg-white border border-gray-200 shadow-sm'>
          <CardContent className='p-4'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-sm text-gray-500 mb-1'>Invested value</p>
                <p className='text-xl font-semibold text-gray-900'>{metrics.investedValue}</p>
              </div>
              <TrendingUp className='h-6 w-6 text-green-600' />
            </div>
          </CardContent>
        </Card>

        {/* Active SIPs */}
        <Card className='bg-white border border-gray-200 shadow-sm'>
          <CardContent className='p-4'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-sm text-gray-500 mb-1'>Active SIPs</p>
                <p className='text-xl font-semibold text-gray-900'>{metrics.activeSips}</p>
                <p className='text-sm text-gray-500 mt-1'>SIP value {metrics.sipValue}</p>
              </div>
              <TrendingUp className='h-6 w-6 text-green-600' />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
