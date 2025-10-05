import { Card, CardContent } from '@/components/ui/card';
import { ChevronDown } from 'lucide-react';

interface InvestmentData {
  currentValue: number;
  investedValue: number;
  totalClients: number;
  activeSIPs: number;
  sipValue: number;
}

interface InvestmentOverviewProps {
  investment: InvestmentData;
}

export default function InvestmentOverview({ investment }: InvestmentOverviewProps) {
  return (
    <Card className='bg-white rounded-[8px] shadow-sm border border-gray-100'>
      <CardContent className='p-4'>
        {/* Section header */}
        <div className='flex items-center justify-between mb-4'>
          <h3 className='text-lg font-semibold text-[#131727]'>Investment overview</h3>
          <div className='relative'>
            <select className='bg-white border border-gray-200 rounded-[6px] px-3 py-2 text-sm text-[#353740] appearance-none pr-8'>
              <option>Loan</option>
            </select>
            <ChevronDown className='absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400' />
          </div>
        </div>

        {/* Investment metrics */}
        <div className='grid grid-cols-5 gap-4'>
          {/* Current value */}
          <div className='bg-white border border-gray-200 rounded-[8px] p-3 shadow-sm'>
            <div className='flex items-center justify-between mb-3'>
              <div className='flex items-center gap-2'>
                <div className='w-4 h-4 bg-green-100 rounded-full flex items-center justify-center'>
                  <div className='w-2 h-2 bg-green-500 rounded-full'></div>
                </div>
                <span className='text-sm font-medium text-[#7c7e84]'>Current value</span>
              </div>
              <div className='w-9 h-9 bg-green-50 rounded-full flex items-center justify-center'>
                <div className='w-4 h-4 bg-green-500 rounded-sm'></div>
              </div>
            </div>
            <div className='text-xl font-semibold text-[#131727]'>
              ₹{investment.currentValue.toLocaleString()}
            </div>
          </div>

          {/* Invested value */}
          <div className='bg-white border border-gray-200 rounded-[8px] p-3 shadow-sm'>
            <div className='flex items-center justify-between mb-3'>
              <div className='flex items-center gap-2'>
                <div className='w-4 h-4 bg-blue-100 rounded-full flex items-center justify-center'>
                  <div className='w-2 h-2 bg-blue-500 rounded-full'></div>
                </div>
                <span className='text-sm font-medium text-[#7c7e84]'>Invested value</span>
              </div>
              <div className='w-9 h-9 bg-green-50 rounded-full flex items-center justify-center'>
                <div className='w-4 h-4 bg-green-500 rounded-sm'></div>
              </div>
            </div>
            <div className='text-xl font-semibold text-[#131727]'>
              ₹{investment.investedValue.toLocaleString()}
            </div>
          </div>

          {/* Total clients */}
          <div className='bg-white border border-gray-200 rounded-[8px] p-3 shadow-sm'>
            <div className='flex items-center justify-between mb-3'>
              <div className='flex items-center gap-2'>
                <div className='w-4 h-4 bg-purple-100 rounded-full flex items-center justify-center'>
                  <div className='w-2 h-2 bg-purple-500 rounded-full'></div>
                </div>
                <span className='text-sm font-medium text-[#7c7e84]'>Total clients</span>
              </div>
              <div className='w-9 h-9 bg-green-50 rounded-full flex items-center justify-center'>
                <div className='w-4 h-4 bg-green-500 rounded-sm'></div>
              </div>
            </div>
            <div className='text-xl font-semibold text-[#131727]'>
              {investment.totalClients.toLocaleString()}
            </div>
          </div>

          {/* Active SIPs */}
          <div className='bg-white border border-gray-200 rounded-[8px] p-3 shadow-sm'>
            <div className='flex items-center justify-between mb-3'>
              <div className='flex items-center gap-2'>
                <div className='w-4 h-4 bg-orange-100 rounded-full flex items-center justify-center'>
                  <div className='w-2 h-2 bg-orange-500 rounded-full'></div>
                </div>
                <span className='text-sm font-medium text-[#7c7e84]'>Active SIPs</span>
              </div>
              <div className='w-9 h-9 bg-green-50 rounded-full flex items-center justify-center'>
                <div className='w-4 h-4 bg-green-500 rounded-sm'></div>
              </div>
            </div>
            <div className='text-xl font-semibold text-[#131727]'>{investment.activeSIPs}</div>
          </div>

          {/* SIP value */}
          <div className='bg-white border border-gray-200 rounded-[8px] p-3 shadow-sm'>
            <div className='flex items-center justify-between mb-3'>
              <div className='flex items-center gap-2'>
                <div className='w-4 h-4 bg-green-100 rounded-full flex items-center justify-center'>
                  <div className='w-2 h-2 bg-green-500 rounded-full'></div>
                </div>
                <span className='text-sm font-medium text-[#7c7e84]'>SIP value</span>
              </div>
              <div className='w-9 h-9 bg-green-50 rounded-full flex items-center justify-center'>
                <div className='w-4 h-4 bg-green-500 rounded-sm'></div>
              </div>
            </div>
            <div className='text-xl font-semibold text-[#131727]'>
              ₹{investment.sipValue.toLocaleString()}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
