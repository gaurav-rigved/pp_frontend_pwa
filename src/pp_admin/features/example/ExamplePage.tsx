import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, FileText, TrendingUp, Activity } from 'lucide-react';

export default function AdminDashboard() {
  return (
    <div className='space-y-6'>
      <div>
        <h1 className='text-3xl font-bold'>Admin Dashboard</h1>
        <p className='text-muted-foreground'>
          Welcome to the EduFund Admin Portal. Manage loans, partners, and system operations.
        </p>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
        <Card>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>Total Loans</CardTitle>
            <FileText className='h-4 w-4 text-muted-foreground' />
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>1,234</div>
            <p className='text-xs text-muted-foreground'>+12% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>Active Partners</CardTitle>
            <Users className='h-4 w-4 text-muted-foreground' />
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>567</div>
            <p className='text-xs text-muted-foreground'>+8% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>Mutual Funds</CardTitle>
            <TrendingUp className='h-4 w-4 text-muted-foreground' />
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>₹12.5M</div>
            <p className='text-xs text-muted-foreground'>+15% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>System Health</CardTitle>
            <Activity className='h-4 w-4 text-muted-foreground' />
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>99.9%</div>
            <p className='text-xs text-muted-foreground'>Uptime this month</p>
          </CardContent>
        </Card>
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest system activities and updates</CardDescription>
          </CardHeader>
          <CardContent>
            <div className='space-y-4'>
              <div className='flex items-center space-x-4'>
                <div className='w-2 h-2 bg-green-500 rounded-full'></div>
                <div className='flex-1'>
                  <p className='text-sm font-medium'>New loan application received</p>
                  <p className='text-xs text-muted-foreground'>2 minutes ago</p>
                </div>
              </div>
              <div className='flex items-center space-x-4'>
                <div className='w-2 h-2 bg-blue-500 rounded-full'></div>
                <div className='flex-1'>
                  <p className='text-sm font-medium'>Partner onboarded successfully</p>
                  <p className='text-xs text-muted-foreground'>15 minutes ago</p>
                </div>
              </div>
              <div className='flex items-center space-x-4'>
                <div className='w-2 h-2 bg-orange-500 rounded-full'></div>
                <div className='flex-1'>
                  <p className='text-sm font-medium'>System maintenance completed</p>
                  <p className='text-xs text-muted-foreground'>1 hour ago</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common administrative tasks</CardDescription>
          </CardHeader>
          <CardContent className='space-y-3'>
            <Button className='w-full justify-start' variant='outline'>
              <Users className='mr-2 h-4 w-4' />
              Manage Partners
            </Button>
            <Button className='w-full justify-start' variant='outline'>
              <FileText className='mr-2 h-4 w-4' />
              Review Loan Applications
            </Button>
            <Button className='w-full justify-start' variant='outline'>
              <TrendingUp className='mr-2 h-4 w-4' />
              View Analytics
            </Button>
            <Button className='w-full justify-start' variant='outline'>
              <Activity className='mr-2 h-4 w-4' />
              System Settings
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
