import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function MFClients() {
  return (
    <div className='space-y-6'>
      <div>
        <h1 className='text-3xl font-bold tracking-tight'>Mutual Fund Clients</h1>
        <p className='text-muted-foreground'>
          Manage and monitor all mutual fund clients and their portfolios
        </p>
      </div>

      <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-4'>
        <Card>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>Total Clients</CardTitle>
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>8,450</div>
            <p className='text-xs text-muted-foreground'>+320 new this month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>Active Clients</CardTitle>
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>7,890</div>
            <p className='text-xs text-muted-foreground'>93% retention rate</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>Avg. Portfolio</CardTitle>
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>₹5.3 L</div>
            <p className='text-xs text-muted-foreground'>Per client</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>New KYC</CardTitle>
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>245</div>
            <p className='text-xs text-muted-foreground'>This week</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Client List</CardTitle>
          <CardDescription>View and manage all mutual fund clients</CardDescription>
        </CardHeader>
        <CardContent>
          <p className='text-sm text-muted-foreground'>
            This feature is under development. Client management functionality will be available
            soon.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
