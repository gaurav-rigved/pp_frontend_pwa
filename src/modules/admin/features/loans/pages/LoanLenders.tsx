import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function LoanLenders() {
  return (
    <div className='space-y-6'>
      <div>
        <h1 className='text-3xl font-bold tracking-tight'>Lenders Management</h1>
        <p className='text-muted-foreground'>
          Manage and monitor all loan lenders and their performance
        </p>
      </div>

      <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-4'>
        <Card>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>Total Lenders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>45</div>
            <p className='text-xs text-muted-foreground'>+2 from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>Active Lenders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>38</div>
            <p className='text-xs text-muted-foreground'>84% of total</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>Total Disbursed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>₹125 cr</div>
            <p className='text-xs text-muted-foreground'>This fiscal year</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>Avg. Approval Time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>7 days</div>
            <p className='text-xs text-muted-foreground'>-2 days improvement</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Lenders List</CardTitle>
          <CardDescription>A list of all registered lenders and their details</CardDescription>
        </CardHeader>
        <CardContent>
          <p className='text-sm text-muted-foreground'>
            This feature is under development. Lenders management functionality will be available
            soon.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
