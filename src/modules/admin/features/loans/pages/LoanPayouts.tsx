import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function LoanPayouts() {
  return (
    <div className='space-y-6'>
      <div>
        <h1 className='text-3xl font-bold tracking-tight'>Loan Payouts</h1>
        <p className='text-muted-foreground'>
          Track and manage commission payouts for education loans
        </p>
      </div>

      <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-4'>
        <Card>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>Total Payouts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>₹12.5 cr</div>
            <p className='text-xs text-muted-foreground'>This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>Pending Payouts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>₹3.2 cr</div>
            <p className='text-xs text-muted-foreground'>125 transactions</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>Processed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>₹9.3 cr</div>
            <p className='text-xs text-muted-foreground'>342 transactions</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>Avg. Commission</CardTitle>
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>2.8%</div>
            <p className='text-xs text-muted-foreground'>Of loan amount</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Payout History</CardTitle>
          <CardDescription>View all commission payouts and their status</CardDescription>
        </CardHeader>
        <CardContent>
          <p className='text-sm text-muted-foreground'>
            This feature is under development. Payout management functionality will be available
            soon.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
