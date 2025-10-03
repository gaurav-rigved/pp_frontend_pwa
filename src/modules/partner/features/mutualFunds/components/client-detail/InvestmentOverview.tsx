import { Card, CardContent } from '@/components/ui/card';
import { TrendingUp, Wallet, CreditCard, Gauge, Percent } from 'lucide-react';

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

      <div className='grid grid-cols-1 gap-2 md:gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5'>
        {/* Current value */}
        <MetricCard
          title='Current value'
          value={metrics.currentValue}
          icon={<TrendingUp className='h-4 w-4' />}
        />

        {/* Invested value */}
        <MetricCard
          title='Invested value'
          value={metrics.investedValue}
          icon={<Wallet className='h-4 w-4' />}
        />

        {/* Active SIPs */}
        <MetricCard
          title='Active SIPs'
          value={metrics.activeSips}
          subtitle={`SIP value ${metrics.sipValue}`}
          icon={<CreditCard className='h-4 w-4' />}
        />

        {/* XIRR */}
        <MetricCard title='XIRR' value={metrics.xirr} icon={<Gauge className='h-4 w-4' />} />

        {/* Absolute returns */}
        <MetricCard
          title='Absolute returns'
          value={metrics.absoluteReturns}
          icon={<Percent className='h-4 w-4' />}
        />
      </div>
    </div>
  );
}

function MetricCard({
  title,
  value,
  subtitle,
  icon,
}: {
  title: string;
  value: string;
  subtitle?: string;
  icon: React.ReactNode;
}) {
  return (
    <Card className='bg-white border border-gray-200 shadow-sm rounded-lg'>
      <CardContent className='p-2 sm:p-3'>
        <div className='flex items-start justify-between'>
          <div>
            <p className='text-sm text-gray-500 mb-1'>{title}</p>
            <p className='text-xl font-semibold text-gray-900'>{value}</p>
            {subtitle ? <p className='text-xs text-gray-500 mt-1'>{subtitle}</p> : null}
          </div>
          <div className='h-7 w-7 shrink-0 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center'>
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
