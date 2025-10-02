import { Button } from '../../../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import {
  TrendingUp,
  Users,
  DollarSign,
  Eye,
  Plus,
  FileText,
  Upload,
  UserPlus,
  FileCheck,
  CreditCard,
} from 'lucide-react';
import WalletIcon from '../../../../assets/Wallet.png';
import EducationIcon from '../../../../assets/images/landing/Layer 2.png';
import { useProfile } from '../../../../features/profile/hooks/useProfile';
import { getBasicProfileDetails } from '../../../../utils/profileStorage';
import type { Partner } from '../../../../features/profile/types/profile';

type DashboardState = 'none' | 'mf' | 'loans' | 'both';
type ProfileData = { partner: Partner; lastUpdated: string };

export default function HomePage() {
  const { data: profileData, isLoading, error } = useProfile();

  // Determine dashboard state from API data
  const getDashboardState = (): DashboardState => {
    if (!profileData?.partner) return 'none';

    const products = profileData.partner.profile?.products;
    const isMfActive = products?.mutualFund?.status === 'ACTIVE';
    const isLoanActive = products?.educationLoan?.status === 'ACTIVE';

    if (isMfActive && isLoanActive) return 'both';
    if (isMfActive) return 'mf';
    if (isLoanActive) return 'loans';
    return 'none';
  };

  const dashboardState = getDashboardState();

  const getPageTitle = () => {
    switch (dashboardState) {
      case 'mf':
        return 'Partner dashboard - (MF Activated)';
      case 'loans':
        return 'Partner dashboard - (Loans Activated)';
      case 'both':
        return 'Partner dashboard - (MF/Loans Activated)';
      default:
        return 'Partner dashboard - (No Product Activated)';
    }
  };

  if (isLoading) {
    return (
      <div className='mx-auto w-full max-w-screen-2xl p-4 sm:p-6'>
        <div className='mb-2'>
          <span className='text-sm text-slate-600'>Loading dashboard...</span>
        </div>
        <WelcomeBanner />
        <div className='mt-6 space-y-4'>
          <Card className='border-[var(--ef-card)] bg-white'>
            <CardContent className='p-6'>
              <div className='h-20 bg-gray-200 rounded animate-pulse' />
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className='mx-auto w-full max-w-screen-2xl p-4 sm:p-6'>
        <div className='mb-2'>
          <span className='text-sm text-red-600'>Error loading dashboard</span>
        </div>
        <WelcomeBanner />
        <Card className='mt-6 border-red-200 bg-red-50'>
          <CardContent className='p-6 text-center'>
            <p className='text-red-600 mb-4'>Failed to load profile data</p>
            <Button onClick={() => window.location.reload()}>Retry</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className='mx-auto w-full max-w-screen-2xl p-4 sm:p-6'>
      <div className='mb-2'>
        <span className='text-sm text-slate-600'>{getPageTitle()}</span>
      </div>
      <WelcomeBanner />

      {dashboardState === 'none' && (
        // Initial State (No Product Activated)
        <div className='mt-6 space-y-4'>
          <FeatureCard
            title='Mutual funds'
            desc={`Ready to boost your income${profileData?.partner?.fullName ? `, ${profileData.partner.fullName.split(' ')[0]}` : ''}? Activate mutual funds on EduFund and start earning high commissions.`}
            icon={<img src={WalletIcon} alt='Wallet' className='size-6' />}
            onLearnHref='/mutual-fund'
            onActivateHref='/mutual-fund'
            canActivate={profileData?.partner?.stats?.canActivateServices?.mutualFunds ?? true}
          />
          <FeatureCard
            title='Education loan'
            desc={`Start distributing education loans through EduFund${profileData?.partner?.fullName ? `, ${profileData.partner.fullName.split(' ')[0]}` : ''}. Help your clients fulfill their dreams and activate a new revenue stream.`}
            icon={<img src={EducationIcon} alt='Education' className='size-6' />}
            onLearnHref='/edu-loan'
            onActivateHref='/edu-loan'
            canActivate={profileData?.partner?.stats?.canActivateServices?.loans ?? true}
          />
        </div>
      )}

      {dashboardState === 'mf' && (
        // MF Activated State
        <>
          <MutualFundsDashboard profileData={profileData} />
          <EducationLoanActivationCard profileData={profileData} />
        </>
      )}

      {dashboardState === 'loans' && (
        // Loans Activated State
        <>
          <EducationLoansDashboard profileData={profileData} />
          <MutualFundsActivationCard profileData={profileData} />
        </>
      )}

      {dashboardState === 'both' && (
        // Both Activated State
        <>
          <MutualFundsDashboard profileData={profileData} />
          <EducationLoansDashboard profileData={profileData} />
        </>
      )}
    </div>
  );
}

function WelcomeBanner({ profileData }: { profileData?: ProfileData }) {
  // Try to get name from profileData first, then fall back to localStorage
  const storedProfile = getBasicProfileDetails();
  const partnerName = profileData?.partner?.fullName || storedProfile?.fullName || 'Partner';
  const firstName = partnerName.split(' ')[0];

  return (
    <Card className='border-[var(--ef-card)] bg-white'>
      <CardHeader className='pb-2'>
        <CardTitle className='text-lg'>Welcome to the partner portal, {firstName}</CardTitle>
        <p className='text-sm text-muted-foreground'>
          Start offering investment options to your clients.
        </p>
      </CardHeader>
      <CardContent>
        <div className='h-44 w-full rounded-lg bg-[var(--ef-card)] sm:h-52' />
      </CardContent>
    </Card>
  );
}

type FeatureCardProps = {
  title: string;
  desc: string;
  icon: React.ReactNode;
  onLearnHref?: string;
  onActivateHref?: string;
  canActivate?: boolean;
};

function MutualFundsDashboard({ profileData }: { profileData?: ProfileData }) {
  const partner = profileData?.partner;
  const mfData = partner?.profile?.products?.mutualFund;
  const activatedDate = mfData?.activatedAt
    ? new Date(mfData.activatedAt).toLocaleDateString()
    : 'N/A';
  const revenueSharing = mfData?.revenueSharing || 0;

  return (
    <div className='mt-6 space-y-6'>
      {/* Dashboard Header */}
      <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
        <div>
          <h2 className='text-xl font-semibold text-gray-900'>Mutual funds dashboard</h2>
          <p className='text-sm text-gray-600'>
            Activated on {activatedDate} | Revenue Share: {revenueSharing}%
          </p>
        </div>
        <div className='flex flex-wrap items-center gap-3'>
          <Button
            variant='outline'
            className='border-gray-200 bg-white text-xs sm:text-sm hover:bg-gray-50'
            asChild
          >
            <a href='/mutual-fund/clients'>
              <Eye className='mr-2 h-4 w-4' />
              Sort/Filters
            </a>
          </Button>
          <Button
            variant='outline'
            className='border-gray-200 bg-white text-xs sm:text-sm hover:bg-gray-50'
            asChild
          >
            <a href='/mutual-fund/clients'>
              <Plus className='mr-2 h-4 w-4' />
              Add client
            </a>
          </Button>
          <Button className='bg-blue-600 text-white hover:bg-blue-700 text-xs sm:text-sm' asChild>
            <a href='/mutual-fund/proposal'>
              <FileText className='mr-2 h-4 w-4' />
              Create a proposal
            </a>
          </Button>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4'>
        <MetricCard
          title='Total AUM'
          value='₹0.00'
          icon={<TrendingUp className='h-5 w-5 text-green-600' />}
          details={[
            { label: 'SIP', value: '₹0' },
            { label: 'One-time', value: '₹0' },
            { label: 'Equity', value: '₹0' },
            { label: 'Non equity', value: '₹0' },
          ]}
          buttonText='View details'
          buttonHref='/mutual-fund'
        />

        <MetricCard
          title='Total MF clients'
          value='0'
          icon={<Users className='h-5 w-5 text-blue-600' />}
          details={[
            { label: 'Active clients', value: '0' },
            { label: 'Inactive clients', value: '0' },
          ]}
          buttonHref='/mutual-fund/clients'
        />

        <MetricCard
          title='Monthly SIP amount'
          value='₹0'
          icon={<DollarSign className='h-5 w-5 text-purple-600' />}
          details={[
            { label: 'No. of SIP clients', value: '0' },
            { label: 'Active SIPs', value: '0' },
          ]}
          buttonHref='/mutual-fund/transactions'
        />

        <MetricCard
          title='Total earnings'
          value='₹0'
          icon={<DollarSign className='h-5 w-5 text-green-600' />}
          details={[
            { label: 'This month', value: '₹0' },
            { label: 'Last month', value: '₹0' },
          ]}
          buttonText='View earnings'
          buttonHref='/mutual-fund/earnings'
        />
      </div>
    </div>
  );
}

function EducationLoansDashboard({ profileData }: { profileData?: ProfileData }) {
  const partner = profileData?.partner;
  const loanData = partner?.profile?.products?.educationLoan;
  const activatedDate = loanData?.activatedAt
    ? new Date(loanData.activatedAt).toLocaleDateString()
    : 'N/A';

  return (
    <div className='mt-6 space-y-6'>
      {/* Dashboard Header */}
      <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
        <div>
          <h2 className='text-xl font-semibold text-slate-900'>Education loans dashboard</h2>
          {loanData?.activatedAt && (
            <p className='text-sm text-gray-600'>Activated on {activatedDate}</p>
          )}
        </div>
        <div className='flex flex-wrap items-center gap-3'>
          <Button variant='outline' className='border-[var(--ef-card)] text-xs sm:text-sm' asChild>
            <a href='/edu-loan/leads'>
              <Eye className='mr-2 h-4 w-4' />
              Sort/Filters
            </a>
          </Button>
          <Button variant='outline' className='border-[var(--ef-card)] text-xs sm:text-sm' asChild>
            <a href='/edu-loan/leads/new'>
              <UserPlus className='mr-2 h-4 w-4' />
              Add lead
            </a>
          </Button>
          <Button
            className='bg-[var(--ef-secondary)] text-white hover:brightness-95 text-xs sm:text-sm'
            asChild
          >
            <a href='/edu-loan/leads'>
              <Upload className='mr-2 h-4 w-4' />
              Upload bulk leads
            </a>
          </Button>
        </div>
      </div>

      {/* Education Loan Metrics Cards */}
      <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5'>
        <EducationMetricCard
          title='Total leads'
          value='0'
          icon={<Users className='h-5 w-5 text-blue-600' />}
          href='/edu-loan/leads'
        />

        <EducationMetricCard
          title='Applications'
          value='0'
          icon={<FileText className='h-5 w-5 text-orange-600' />}
          href='/edu-loan/leads'
        />

        <EducationMetricCard
          title='Sanctioned'
          value='₹0'
          icon={<FileCheck className='h-5 w-5 text-green-600' />}
          href='/edu-loan/leads'
        />

        <EducationMetricCard
          title='Disbursed'
          value='₹0'
          icon={<DollarSign className='h-5 w-5 text-purple-600' />}
          href='/edu-loan/leads'
        />

        <EducationMetricCard
          title='Total earnings'
          value='₹0'
          icon={<CreditCard className='h-5 w-5 text-green-600' />}
          href='/edu-loan/earnings'
        />
      </div>
    </div>
  );
}

function EducationLoanActivationCard({ profileData }: { profileData?: ProfileData }) {
  const partner = profileData?.partner;
  const partnerName = partner?.fullName || 'Partner';
  const canActivate = partner?.stats?.canActivateServices?.loans ?? true;

  return (
    <Card className='mt-6 border-[var(--ef-card)] bg-white'>
      <CardContent className='flex flex-col gap-4 p-4 sm:flex-row sm:items-start sm:justify-between sm:p-6'>
        <div className='flex-1'>
          <h3 className='text-lg font-semibold text-slate-900'>Education loan</h3>
          <p className='mt-1 max-w-3xl text-sm text-slate-600'>
            {canActivate
              ? `Start distributing education loans through EduFund, ${partnerName.split(' ')[0]}. Help your clients fulfill their dreams and activate a new revenue stream.`
              : 'Complete your profile verification to activate education loans.'}
          </p>
          <div className='mt-4 flex flex-col gap-3 sm:flex-row'>
            <Button variant='outline' className='border-[var(--ef-card)]' asChild>
              <a href='/edu-loan'>Learn more</a>
            </Button>
            <Button
              className={`${canActivate ? 'bg-[var(--ef-secondary)] text-white hover:brightness-95' : 'bg-gray-400 text-white cursor-not-allowed'}`}
              disabled={!canActivate}
              asChild={canActivate}
            >
              {canActivate ? (
                <a href='/edu-loan'>Activate now</a>
              ) : (
                <span>Complete verification</span>
              )}
            </Button>
          </div>
        </div>
        <div className='flex justify-center sm:block sm:shrink-0'>
          <div className='grid size-12 place-items-center rounded-full bg-[var(--ef-card)] text-[var(--ef-secondary)]'>
            <img src={EducationIcon} alt='Education' className='size-6' />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function MutualFundsActivationCard({ profileData }: { profileData?: ProfileData }) {
  const partner = profileData?.partner;
  const partnerName = partner?.fullName || 'Partner';
  const canActivate = partner?.stats?.canActivateServices?.mutualFunds ?? true;

  return (
    <Card className='mt-6 border-[var(--ef-card)] bg-white'>
      <CardContent className='flex flex-col gap-4 p-4 sm:flex-row sm:items-start sm:justify-between sm:p-6'>
        <div className='flex-1'>
          <h3 className='text-lg font-semibold text-slate-900'>Mutual funds</h3>
          <p className='mt-1 max-w-3xl text-sm text-slate-600'>
            {canActivate
              ? `Ready to boost your income, ${partnerName.split(' ')[0]}? Activate mutual funds on EduFund and start earning high commissions.`
              : 'Complete your profile verification to activate mutual funds.'}
          </p>
          <div className='mt-4 flex flex-col gap-3 sm:flex-row'>
            <Button variant='outline' className='border-[var(--ef-card)]' asChild>
              <a href='/mutual-fund'>Learn more</a>
            </Button>
            <Button
              className={`${canActivate ? 'bg-[var(--ef-secondary)] text-white hover:brightness-95' : 'bg-gray-400 text-white cursor-not-allowed'}`}
              disabled={!canActivate}
              asChild={canActivate}
            >
              {canActivate ? (
                <a href='/mutual-fund'>Activate now</a>
              ) : (
                <span>Complete verification</span>
              )}
            </Button>
          </div>
        </div>
        <div className='flex justify-center sm:block sm:shrink-0'>
          <div className='grid size-12 place-items-center rounded-full bg-[var(--ef-card)] text-[var(--ef-secondary)]'>
            <img src={WalletIcon} alt='Wallet' className='size-6' />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

type EducationMetricCardProps = {
  title: string;
  value: string;
  icon: React.ReactNode;
  href?: string;
};

function EducationMetricCard({ title, value, icon, href }: EducationMetricCardProps) {
  const CardWrapper = href ? 'a' : 'div';
  const cardProps = href ? { href, className: 'block' } : {};

  return (
    <CardWrapper {...cardProps}>
      <Card
        className={`border-[var(--ef-card)] bg-white ${href ? 'hover:shadow-md transition-shadow cursor-pointer' : ''}`}
      >
        <CardContent className='p-4'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-sm text-slate-600'>{title}</p>
              <p className='text-2xl font-bold text-slate-900'>{value}</p>
            </div>
            <div className='text-green-600'>{icon}</div>
          </div>
        </CardContent>
      </Card>
    </CardWrapper>
  );
}

type MetricCardProps = {
  title: string;
  value: string;
  icon: React.ReactNode;
  details: Array<{ label: string; value: string }>;
  buttonText?: string;
  buttonHref?: string;
};

function MetricCard({ title, value, icon, details, buttonText, buttonHref }: MetricCardProps) {
  return (
    <Card className='border border-gray-200 bg-white shadow-sm'>
      <CardContent className='p-4'>
        <div className='flex items-start justify-between mb-3'>
          <div className='flex-1'>
            <p className='text-sm text-gray-600 mb-1'>{title}</p>
            <p className='text-2xl font-bold text-gray-900'>{value}</p>
          </div>
          <div className='text-green-600 ml-2'>{icon}</div>
        </div>

        {(buttonText || buttonHref) && (
          <Button
            variant='outline'
            size='sm'
            className='mb-3 w-full border-gray-200 text-xs bg-gray-50 hover:bg-gray-100'
            asChild={!!buttonHref}
          >
            {buttonHref ? (
              <a href={buttonHref}>{buttonText || 'View details'}</a>
            ) : (
              <span>{buttonText}</span>
            )}
          </Button>
        )}

        <div className='space-y-1.5'>
          {details.map((detail, index) => (
            <div key={index} className='flex justify-between text-xs'>
              <span className='text-gray-600'>{detail.label}:</span>
              <span className='font-medium text-gray-900'>{detail.value}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function FeatureCard({
  title,
  desc,
  icon,
  onLearnHref = '#',
  onActivateHref = '#',
  canActivate = true,
}: FeatureCardProps) {
  return (
    <Card className='border-[var(--ef-card)] bg-white'>
      <CardContent className='flex flex-col gap-4 p-4 sm:flex-row sm:items-start sm:justify-between sm:p-6'>
        <div className='flex-1'>
          <h3 className='text-lg font-semibold text-slate-900'>{title}</h3>
          <p className='mt-1 max-w-3xl text-sm text-slate-600'>{desc}</p>
          <div className='mt-4 flex flex-col gap-3 sm:flex-row'>
            <Button variant='outline' className='border-[var(--ef-card)]' asChild>
              <a href={onLearnHref}>Learn more</a>
            </Button>
            <Button
              className={`${canActivate ? 'bg-[var(--ef-secondary)] text-white hover:brightness-95' : 'bg-gray-400 text-white cursor-not-allowed'}`}
              disabled={!canActivate}
              asChild={canActivate}
            >
              {canActivate ? (
                <a href={onActivateHref}>Activate now</a>
              ) : (
                <span>Complete verification</span>
              )}
            </Button>
          </div>
        </div>
        <div className='flex justify-center sm:block sm:shrink-0'>
          <div className='grid size-12 place-items-center rounded-full bg-[var(--ef-card)] text-[var(--ef-secondary)]'>
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
