import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function AllPartners() {
  return (
    <div className='space-y-6'>
      <div>
        <h1 className='text-3xl font-bold tracking-tight'>All Partners</h1>
        <p className='text-muted-foreground'>
          Manage and monitor all registered partners across products
        </p>
      </div>

      <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-4'>
        <Card>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>Total Partners</CardTitle>
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>1,234</div>
            <p className='text-xs text-muted-foreground'>+45 this month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>Active Partners</CardTitle>
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>987</div>
            <p className='text-xs text-muted-foreground'>80% activity rate</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>Total Commission</CardTitle>
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>₹18.5 cr</div>
            <p className='text-xs text-muted-foreground'>This quarter</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>Top Performers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>125</div>
            <p className='text-xs text-muted-foreground'>Gold tier partners</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Partner List</CardTitle>
          <CardDescription>View all partners with their performance metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <p className='text-sm text-muted-foreground'>
            This feature is under development. Partner management functionality will be available
            soon.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
