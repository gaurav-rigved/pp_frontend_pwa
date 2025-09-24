import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Users, DollarSign, Eye, Plus, FileText, Upload, UserPlus, FileCheck, CreditCard, CheckCircle, XCircle } from "lucide-react";
import { useState } from "react";
import WalletIcon from "@/assets/Wallet.png";
import EducationIcon from "@/assets/images/landing/Layer 2.png";

type DashboardState = 'none' | 'mf' | 'loans' | 'both';

export default function HomePage() {
  // Simulate product activation state - in real app this would come from store/API
  const [dashboardState, setDashboardState] = useState<DashboardState>('both'); // Change to see different states

  const getPageTitle = () => {
    switch (dashboardState) {
      case 'mf': return 'Partner dashboard - (MF Activated)';
      case 'loans': return 'Partner dashboard - (Loans Activated)';
      case 'both': return 'Partner dashboard - (MF/Loans Activated)';
      default: return 'Partner dashboard - (No Product Activated)';
    }
  };

  return (
    <div className="mx-auto w-full max-w-screen-2xl p-4 sm:p-6">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm text-slate-600">{getPageTitle()}</span>
        {/* State Selector - remove in production */}
        <DashboardStateSelector 
          currentState={dashboardState} 
          onStateChange={setDashboardState} 
        />
      </div>
      <WelcomeBanner />
      
      {dashboardState === 'none' && (
        // Initial State (No Product Activated)
        <div className="mt-6 space-y-4">
          <FeatureCard
            title="Mutual funds"
            desc="Ready to boost your income? Activate mutual funds on EduFund and start earning high commissions."
            icon={<img src={WalletIcon} alt="Wallet" className="size-6" />}
            onLearnHref="#"
            onActivateHref="/mutual-fund/activate"
          />
          <FeatureCard
            title="Education loan"
            desc="Start distributing education loans through EduFund. Help your clients fulfill their dreams and activate a new revenue stream."
            icon={<img src={EducationIcon} alt="Education" className="size-6" />}
            onLearnHref="#"
            onActivateHref="/edu-loan/activate"
          />
        </div>
      )}

      {dashboardState === 'mf' && (
        // MF Activated State
        <>
          <MutualFundsDashboard />
          <EducationLoanActivationCard />
        </>
      )}

      {dashboardState === 'loans' && (
        // Loans Activated State
        <>
          <EducationLoansDashboard />
          <MutualFundsActivationCard />
        </>
      )}

      {dashboardState === 'both' && (
        // Both Activated State
        <>
          <MutualFundsDashboard />
          <EducationLoansDashboard />
        </>
      )}
    </div>
  );
}

function WelcomeBanner() {
  return (
    <Card className="border-[var(--ef-card)] bg-white">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">Welcome to the partner portal</CardTitle>
        <p className="text-sm text-muted-foreground">Start offering investment options to your clients.</p>
      </CardHeader>
      <CardContent>
        <div className="h-44 w-full rounded-lg bg-[var(--ef-card)] sm:h-52" />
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
};

function MutualFundsDashboard() {
  return (
    <div className="mt-6 space-y-6">
      {/* Chart Placeholder */}
      <Card className="border border-gray-200 bg-white shadow-sm">
        <CardContent className="p-6">
          <div className="h-64 w-full rounded-lg bg-gray-100" />
        </CardContent>
      </Card>

      {/* Dashboard Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-xl font-semibold text-gray-900">Mutual funds dashboard</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="outline" className="border-gray-200 bg-white text-xs sm:text-sm hover:bg-gray-50">
            <Eye className="mr-2 h-4 w-4" />
            Sort/Filters
          </Button>
          <Button variant="outline" className="border-gray-200 bg-white text-xs sm:text-sm hover:bg-gray-50">
            <Plus className="mr-2 h-4 w-4" />
            Add client
          </Button>
          <Button className="bg-blue-600 text-white hover:bg-blue-700 text-xs sm:text-sm">
            <FileText className="mr-2 h-4 w-4" />
            Create a proposal
          </Button>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Total AUM (in cr.)"
          value="₹123.45 Cr"
          icon={<TrendingUp className="h-5 w-5 text-green-600" />}
          details={[
            { label: "SIP", value: "₹75Cr" },
            { label: "One-time", value: "₹25Cr" },
            { label: "Equity", value: "₹70Cr" },
            { label: "Non equity", value: "₹30Cr" }
          ]}
          buttonText="Asset allocation"
        />
        
        <MetricCard
          title="Total MF clients"
          value="800"
          icon={<Users className="h-5 w-5 text-green-600" />}
          details={[
            { label: "Active clients", value: "700" },
            { label: "Inactive clients", value: "100" }
          ]}
        />
        
        <MetricCard
          title="SIP amount in jul' 25"
          value="₹5,00,000"
          icon={<DollarSign className="h-5 w-5 text-green-600" />}
          details={[
            { label: "No. of SIP clients", value: "300" },
            { label: "SIP counts", value: "100" }
          ]}
        />
        
        <MetricCard
          title="Total earnings"
          value="₹3,00,000"
          icon={<DollarSign className="h-5 w-5 text-green-600" />}
          details={[
            { label: "July 25", value: "₹10,000" },
            { label: "Jun 25", value: "₹10,000" }
          ]}
        />
      </div>
    </div>
  );
}

function EducationLoansDashboard() {
  return (
    <div className="mt-6 space-y-6">
      {/* Dashboard Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-xl font-semibold text-slate-900">Education loans dashboard</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="outline" className="border-[var(--ef-card)] text-xs sm:text-sm">
            <Eye className="mr-2 h-4 w-4" />
            Sort/Filters
          </Button>
          <Button variant="outline" className="border-[var(--ef-card)] text-xs sm:text-sm">
            <UserPlus className="mr-2 h-4 w-4" />
            Add lead
          </Button>
          <Button className="bg-[var(--ef-secondary)] text-white hover:brightness-95 text-xs sm:text-sm">
            <Upload className="mr-2 h-4 w-4" />
            Upload bulk leads
          </Button>
        </div>
      </div>

      {/* Education Loan Metrics Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <EducationMetricCard
          title="Total leads"
          value="₹00"
          icon={<Users className="h-5 w-5 text-green-600" />}
        />
        
        <EducationMetricCard
          title="Total logins"
          value="00"
          icon={<FileText className="h-5 w-5 text-green-600" />}
        />
        
        <EducationMetricCard
          title="Total sanctioned"
          value="₹00"
          icon={<FileCheck className="h-5 w-5 text-green-600" />}
        />
        
        <EducationMetricCard
          title="Total disbursement"
          value="₹00"
          icon={<DollarSign className="h-5 w-5 text-green-600" />}
        />
        
        <EducationMetricCard
          title="Total earnings"
          value="₹00"
          icon={<CreditCard className="h-5 w-5 text-green-600" />}
        />
      </div>
    </div>
  );
}

function EducationLoanActivationCard() {
  return (
    <Card className="mt-6 border-[var(--ef-card)] bg-white">
      <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-start sm:justify-between sm:p-6">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-slate-900">Education loan</h3>
          <p className="mt-1 max-w-3xl text-sm text-slate-600">
            Start distributing education loans through EduFund. Help your clients fulfill their dreams and activate a new revenue stream.
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <Button variant="outline" className="border-[var(--ef-card)]" asChild>
              <a href="#">Learn more</a>
            </Button>
            <Button className="bg-[var(--ef-secondary)] text-white hover:brightness-95" asChild>
              <a href="/edu-loan/activate">Activate now</a>
            </Button>
          </div>
        </div>
        <div className="flex justify-center sm:block sm:shrink-0">
          <div className="grid size-12 place-items-center rounded-full bg-[var(--ef-card)] text-[var(--ef-secondary)]">
            <img src={EducationIcon} alt="Education" className="size-6" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function MutualFundsActivationCard() {
  return (
    <Card className="mt-6 border-[var(--ef-card)] bg-white">
      <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-start sm:justify-between sm:p-6">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-slate-900">Mutual funds</h3>
          <p className="mt-1 max-w-3xl text-sm text-slate-600">
            Ready to boost your income? Activate mutual funds on EduFund and start earning high commissions.
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <Button variant="outline" className="border-[var(--ef-card)]" asChild>
              <a href="#">Learn more</a>
            </Button>
            <Button className="bg-[var(--ef-secondary)] text-white hover:brightness-95" asChild>
              <a href="/mutual-fund/activate">Activate now</a>
            </Button>
          </div>
        </div>
        <div className="flex justify-center sm:block sm:shrink-0">
          <div className="grid size-12 place-items-center rounded-full bg-[var(--ef-card)] text-[var(--ef-secondary)]">
            <img src={WalletIcon} alt="Wallet" className="size-6" />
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
};

function EducationMetricCard({ title, value, icon }: EducationMetricCardProps) {
  return (
    <Card className="border-[var(--ef-card)] bg-white">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-600">{title}</p>
            <p className="text-2xl font-bold text-slate-900">{value}</p>
          </div>
          <div className="text-green-600">{icon}</div>
        </div>
      </CardContent>
    </Card>
  );
}

type MetricCardProps = {
  title: string;
  value: string;
  icon: React.ReactNode;
  details: Array<{ label: string; value: string }>;
  buttonText?: string;
};

function MetricCard({ title, value, icon, details, buttonText }: MetricCardProps) {
  return (
    <Card className="border border-gray-200 bg-white shadow-sm">
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <p className="text-sm text-gray-600 mb-1">{title}</p>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
          </div>
          <div className="text-green-600 ml-2">{icon}</div>
        </div>
        
        {buttonText && (
          <Button variant="outline" size="sm" className="mb-3 w-full border-gray-200 text-xs bg-gray-50 hover:bg-gray-100">
            {buttonText}
          </Button>
        )}
        
        <div className="space-y-1.5">
          {details.map((detail, index) => (
            <div key={index} className="flex justify-between text-xs">
              <span className="text-gray-600">{detail.label}:</span>
              <span className="font-medium text-gray-900">{detail.value}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function FeatureCard({ title, desc, icon, onLearnHref = "#", onActivateHref = "#" }: FeatureCardProps) {
  return (
    <Card className="border-[var(--ef-card)] bg-white">
      <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-start sm:justify-between sm:p-6">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
          <p className="mt-1 max-w-3xl text-sm text-slate-600">{desc}</p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <Button variant="outline" className="border-[var(--ef-card)]" asChild>
              <a href={onLearnHref}>Learn more</a>
            </Button>
            <Button className="bg-[var(--ef-secondary)] text-white hover:brightness-95" asChild>
              <a href={onActivateHref}>Activate now</a>
            </Button>
          </div>
        </div>
        <div className="flex justify-center sm:block sm:shrink-0">
          <div className="grid size-12 place-items-center rounded-full bg-[var(--ef-card)] text-[var(--ef-secondary)]">
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}


type DashboardStateSelectorProps = {
  currentState: DashboardState;
  onStateChange: (state: DashboardState) => void;
};

function DashboardStateSelector({ currentState, onStateChange }: DashboardStateSelectorProps) {
  const states = [
    {
      id: 'none' as const,
      label: 'Both Inactive',
      description: 'No Product Activated',
      icon: <XCircle className="w-4 h-4" />,
      color: 'text-red-600'
    },
    {
      id: 'mf' as const,
      label: 'MF Active',
      description: 'Mutual Fund Activated',
      icon: <img src={WalletIcon} alt="Wallet" className="w-4 h-4" />,
      color: 'text-blue-600'
    },
    {
      id: 'loans' as const,
      label: 'Loans Active',
      description: 'Education Loans Activated',
      icon: <img src={EducationIcon} alt="Education" className="w-4 h-4" />,
      color: 'text-green-600'
    },
    {
      id: 'both' as const,
      label: 'Both Active',
      description: 'MF & Loans Activated',
      icon: <CheckCircle className="w-4 h-4" />,
      color: 'text-purple-600'
    }
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {states.map((state) => (
        <Button
          key={state.id}
          variant={currentState === state.id ? "default" : "outline"}
          size="sm"
          onClick={() => onStateChange(state.id)}
          className={`text-xs ${
            currentState === state.id 
              ? "bg-[var(--ef-secondary)] text-white hover:brightness-95" 
              : "border-[var(--ef-card)] hover:bg-gray-50"
          }`}
        >
          <span className={`mr-1 ${state.color}`}>{state.icon}</span>
          <span className="hidden sm:inline">{state.label}</span>
          <span className="sm:hidden">{state.label.split(' ')[0]}</span>
        </Button>
      ))}
    </div>
  );
}
