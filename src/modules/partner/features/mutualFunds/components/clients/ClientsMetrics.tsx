import { Card, CardContent } from '@/components/ui/card';
import { Users, UserCheck, UserX } from 'lucide-react';

interface ClientMetrics {
  totalClients: number;
  activeClients: number;
  inactiveClients: number;
}

interface ClientsMetricsProps {
  metrics: ClientMetrics;
}

export default function ClientsMetrics({ metrics }: ClientsMetricsProps) {
  const { totalClients, activeClients, inactiveClients } = metrics;

  return (
    <div className='grid grid-cols-1 gap-4 sm:grid-cols-3'>
      <Card className='border-gray-200 bg-white rounded-md'>
        <CardContent className='p-3'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-xs text-gray-600'>Total clients</p>
              <p className='text-xl font-bold text-gray-900'>{totalClients}</p>
            </div>
            <div className='flex h-8 w-8 items-center justify-center rounded-md bg-green-100'>
              <Users className='h-4 w-4 text-green-600' />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className='border-gray-200 bg-white rounded-md'>
        <CardContent className='p-3'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-xs text-gray-600'>Active clients</p>
              <p className='text-xl font-bold text-gray-900'>{activeClients}</p>
            </div>
            <div className='flex h-8 w-8 items-center justify-center rounded-md bg-green-100'>
              <UserCheck className='h-4 w-4 text-green-600' />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className='border-gray-200 bg-white rounded-md'>
        <CardContent className='p-3'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-xs text-gray-600'>Inactive clients</p>
              <p className='text-xl font-bold text-gray-900'>{inactiveClients}</p>
            </div>
            <div className='flex h-8 w-8 items-center justify-center rounded-md bg-green-100'>
              <UserX className='h-4 w-4 text-green-600' />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
