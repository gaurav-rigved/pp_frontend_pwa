import {
  ArrowLeft,
  TrendingUp,
  Users,
  DollarSign,
  BarChart3,
  FileText,
  CreditCard,
  Download,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface MutualFundDashboardProps {
  onBack: () => void;
}

export default function MutualFundDashboard({ onBack }: MutualFundDashboardProps) {
  const stats = [
    {
      title: 'Total AUM',
      value: '₹2.5 Cr',
      change: '+12.5%',
      changeType: 'positive' as const,
      icon: TrendingUp,
    },
    {
      title: 'Active Clients',
      value: '156',
      change: '+8.2%',
      changeType: 'positive' as const,
      icon: Users,
    },
    {
      title: 'Monthly Commission',
      value: '₹45,000',
      change: '+15.3%',
      changeType: 'positive' as const,
      icon: DollarSign,
    },
    {
      title: 'Transactions',
      value: '89',
      change: '+5.1%',
      changeType: 'positive' as const,
      icon: BarChart3,
    },
  ];

  const recentTransactions = [
    {
      id: 1,
      client: 'Rajesh Kumar',
      amount: '₹50,000',
      fund: 'HDFC Equity Fund',
      date: '2024-01-15',
      status: 'Completed',
    },
    {
      id: 2,
      client: 'Priya Sharma',
      amount: '₹25,000',
      fund: 'SBI Bluechip Fund',
      date: '2024-01-14',
      status: 'Pending',
    },
    {
      id: 3,
      client: 'Amit Patel',
      amount: '₹75,000',
      fund: 'ICICI Prudential Fund',
      date: '2024-01-13',
      status: 'Completed',
    },
    {
      id: 4,
      client: 'Sunita Singh',
      amount: '₹30,000',
      fund: 'Axis Long Term Fund',
      date: '2024-01-12',
      status: 'Completed',
    },
  ];

  const quickActions = [
    {
      title: 'New Investment',
      description: 'Process new mutual fund investment',
      icon: FileText,
      color: 'bg-blue-500',
    },
    {
      title: 'SIP Setup',
      description: 'Set up systematic investment plan',
      icon: CreditCard,
      color: 'bg-green-500',
    },
    {
      title: 'Client Report',
      description: 'Generate client investment report',
      icon: Download,
      color: 'bg-purple-500',
    },
  ];

  return (
    <main className='min-h-dvh bg-[var(--ef-bg)] text-slate-800'>
      {/* Header */}
      <div className='mx-auto max-w-screen-2xl px-4 sm:px-6 py-4'>
        <div className='flex items-center justify-between'>
          <button
            onClick={onBack}
            className='flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors'
          >
            <ArrowLeft className='h-4 w-4' />
            Back to Dashboard
          </button>
          <div className='text-sm text-slate-500'>Mutual Funds Dashboard</div>
        </div>
      </div>

      <div className='mx-auto max-w-screen-2xl px-4 sm:px-6 space-y-6'>
        {/* Welcome Section */}
        <div className='bg-gradient-to-r from-[#2E4FE0] to-[#032deb] text-white rounded-2xl p-6'>
          <h1 className='text-2xl font-bold mb-2'>Welcome to Mutual Funds Dashboard</h1>
          <p className='text-white/80'>
            Manage your mutual fund business and track your performance
          </p>
        </div>

        {/* Stats Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
          {stats.map((stat, index) => (
            <Card key={index} className='border-[var(--ef-card)] bg-white'>
              <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                <CardTitle className='text-sm font-medium text-slate-600'>{stat.title}</CardTitle>
                <stat.icon className='h-4 w-4 text-slate-400' />
              </CardHeader>
              <CardContent>
                <div className='text-2xl font-bold'>{stat.value}</div>
                <p
                  className={`text-xs ${
                    stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {stat.change} from last month
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
          {quickActions.map((action, index) => (
            <Card
              key={index}
              className='border-[var(--ef-card)] bg-white hover:shadow-md transition-shadow cursor-pointer'
            >
              <CardContent className='p-6'>
                <div className='flex items-center space-x-4'>
                  <div className={`p-3 rounded-lg ${action.color}`}>
                    <action.icon className='h-6 w-6 text-white' />
                  </div>
                  <div>
                    <h3 className='font-semibold text-slate-900'>{action.title}</h3>
                    <p className='text-sm text-slate-600'>{action.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Recent Transactions */}
        <Card className='border-[var(--ef-card)] bg-white'>
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className='space-y-4'>
              {recentTransactions.map(transaction => (
                <div
                  key={transaction.id}
                  className='flex items-center justify-between p-4 border border-slate-200 rounded-lg'
                >
                  <div className='flex items-center space-x-4'>
                    <div className='w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center'>
                      <FileText className='h-5 w-5 text-slate-600' />
                    </div>
                    <div>
                      <p className='font-medium text-slate-900'>{transaction.client}</p>
                      <p className='text-sm text-slate-600'>{transaction.fund}</p>
                    </div>
                  </div>
                  <div className='text-right'>
                    <p className='font-semibold text-slate-900'>{transaction.amount}</p>
                    <p className='text-sm text-slate-600'>{transaction.date}</p>
                  </div>
                  <div className='text-right'>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        transaction.status === 'Completed'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {transaction.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className='mt-4'>
              <Button variant='outline' className='w-full'>
                View All Transactions
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Performance Chart Placeholder */}
        <Card className='border-[var(--ef-card)] bg-white'>
          <CardHeader>
            <CardTitle>Performance Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className='h-64 bg-slate-50 rounded-lg flex items-center justify-center'>
              <p className='text-slate-500'>Chart component would go here</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
