import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function MFDashboard() {
  return (
    <div className='space-y-6'>
      <div>
        <h1 className='text-3xl font-bold tracking-tight'>Mutual Funds Dashboard</h1>
        <p className='text-muted-foreground'>
          Overview of mutual funds performance and partner activity
        </p>
      </div>

      <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-4'>
        <Card>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>Total AUM</CardTitle>
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>₹450 cr</div>
            <p className='text-xs text-muted-foreground'>+12% from last month</p>
          </CardContent>
        </Card>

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
            <CardTitle className='text-sm font-medium'>Commission Earned</CardTitle>
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>₹5.2 cr</div>
            <p className='text-xs text-muted-foreground'>This quarter</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>Active SIPs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>3,245</div>
            <p className='text-xs text-muted-foreground'>₹12.5 cr monthly</p>
          </CardContent>
        </Card>
      </div>

      <div className='grid gap-4 md:grid-cols-2'>
        <Card>
          <CardHeader>
            <CardTitle>Top Performing Funds</CardTitle>
            <CardDescription>Best performing mutual funds this month</CardDescription>
          </CardHeader>
          <CardContent>
            <p className='text-sm text-muted-foreground'>
              This feature is under development. Fund performance analytics will be available soon.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Partner Activity</CardTitle>
            <CardDescription>Recent transactions and partner engagement</CardDescription>
          </CardHeader>
          <CardContent>
            <p className='text-sm text-muted-foreground'>
              This feature is under development. Partner activity tracking will be available soon.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
