import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function PartnerPerformance() {
  return (
    <div className='space-y-6'>
      <div>
        <h1 className='text-3xl font-bold tracking-tight'>Partner Performance</h1>
        <p className='text-muted-foreground'>Analyze partner performance metrics and rankings</p>
      </div>

      <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-4'>
        <Card>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>Top Performer</CardTitle>
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>₹2.5 cr</div>
            <p className='text-xs text-muted-foreground'>Revenue this month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>Avg. Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>₹18.5 L</div>
            <p className='text-xs text-muted-foreground'>Per partner</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>Conversion Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>28%</div>
            <p className='text-xs text-muted-foreground'>Average across all</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>Retention</CardTitle>
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>92%</div>
            <p className='text-xs text-muted-foreground'>Partner retention</p>
          </CardContent>
        </Card>
      </div>

      <div className='grid gap-4 md:grid-cols-2'>
        <Card>
          <CardHeader>
            <CardTitle>Top 10 Partners</CardTitle>
            <CardDescription>Highest revenue generating partners</CardDescription>
          </CardHeader>
          <CardContent>
            <p className='text-sm text-muted-foreground'>
              This feature is under development. Partner rankings will be available soon.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Performance Trends</CardTitle>
            <CardDescription>Partner performance over time</CardDescription>
          </CardHeader>
          <CardContent>
            <p className='text-sm text-muted-foreground'>
              This feature is under development. Performance analytics will be available soon.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
