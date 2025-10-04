import { Route, Routes } from 'react-router-dom';

// Layout components
import LayoutWrapper from '@/components/layouts/layout-wrapper';
import ProtectedRoute from '@/components/ProtectedRoute';
import PublicRoute from '@/components/PublicRoute';

// Auth pages
import Login from '@/modules/partner/features/auth/pages/login';
import SignUp from '@/modules/partner/features/auth/pages/signup';

// Admin auth pages
import AdminLogin from '@/modules/admin/features/auth/pages/AdminLogin';
import AdminSignUp from '@/modules/admin/features/auth/pages/AdminSignUp';

// Home page
import HomePage from '@/modules/partner/features/home/pages/home';

// Profile page
import ProfilePage from '@/modules/partner/features/profile/pages/profile';

// Mutual Fund pages
import MutualFundLanding from '@/modules/partner/features/mutualFunds/pages/dashbaord';
import MutualFundLearnPage from '@/modules/partner/features/mutualFunds/pages/learn';
import ClientsPage from '@/modules/partner/features/mutualFunds/pages/clients';
import ClientDetailPage from '@/modules/partner/features/mutualFunds/pages/client-detail';
import PayoutPage from '@/modules/partner/features/mutualFunds/pages/payout';
import EarningsPage from '@/modules/partner/features/mutualFunds/pages/earnings';
import TransactionsPage from '@/modules/partner/features/mutualFunds/pages/transactions';
import ProposalsPage from '@/modules/partner/features/mutualFunds/pages/proposals';
import OnboardingLayout from '@/modules/partner/features/mutualFunds/components/onboarding/OnboardingLayout';

// Edu Loan pages
import EduLoanDashboard from '@/modules/partner/features/loans/pages/dashboard';
import EduLoanLearnPage from '@/modules/partner/features/loans/pages/learn';
import EduLoanLeadsPage from '@/modules/partner/features/loans/pages/leads';
import AddLeadPage from '@/modules/partner/features/loans/pages/add-lead';
import PayoutsPage from '@/modules/partner/features/loans/pages/payouts';
import EduLoanEarningsPage from '@/modules/partner/features/loans/pages/earnings';
import EduLoanOnboardingLayout from '@/modules/partner/features/loans/components/onboarding/OnboardingLayout';

// Protection components
import MutualFundGuard from '@/modules/partner/features/mutualFunds/components/MutualFundGuard';
import MutualFundInactivePage from '@/modules/partner/features/mutualFunds/pages/inactive';
import EduLoanGuard from '@/modules/partner/features/loans/components/EduLoanGuard';
import EduLoanInactivePage from '@/modules/partner/features/loans/pages/inactive';

// Admin components
import AdminGuard from '@/modules/admin/components/AdminGuard';
import AdminLayout from '@/modules/admin/layout/AdminLayout';
import ExamplePage from '@/modules/admin/features/clients/pages/ExamplePage';
import LoanDashboard from '@/modules/admin/features/loans/pages/LoanDashboard';
import LoanApplicantListing from '@/modules/admin/features/loans/pages/LoanApplicantListing';
import LoanApplicantDetail from '@/modules/admin/features/loans/pages/LoanApplicantDetail';
import LoanLenders from '@/modules/admin/features/loans/pages/LoanLenders';
import LoanPayouts from '@/modules/admin/features/loans/pages/LoanPayouts';
import MFDashboard from '@/modules/admin/features/mutualFunds/pages/MFDashboard';
import MFClients from '@/modules/admin/features/mutualFunds/pages/MFClients';
import MFProposals from '@/modules/admin/features/mutualFunds/pages/MFProposals';
import MFTransactions from '@/modules/admin/features/mutualFunds/pages/MFTransactions';
import MFEarnings from '@/modules/admin/features/mutualFunds/pages/MFEarnings';
import MFPayouts from '@/modules/admin/features/mutualFunds/pages/MFPayouts';
import AllPartners from '@/modules/admin/features/partners/pages/AllPartners';
import PartnerPerformance from '@/modules/admin/features/partners/pages/PartnerPerformance';
import Unauthorized from '@/components/Unauthorized';

export default function AppRoutes() {
  return (
    <Routes>
      {/* ===========================================
          PUBLIC ROUTES
          No authentication required, but redirect if already logged in
          =========================================== */}
      <Route
        path='/login'
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />
      <Route
        path='/signup'
        element={
          <PublicRoute>
            <SignUp />
          </PublicRoute>
        }
      />
      {/* Admin Auth Routes */}
      <Route
        path='/admin/login'
        element={
          <PublicRoute>
            <AdminLogin />
          </PublicRoute>
        }
      />
      <Route
        path='/admin/signup'
        element={
          <PublicRoute>
            <AdminSignUp />
          </PublicRoute>
        }
      />

      {/* Activation flows - accessible without authentication but with sidebar */}
      <Route
        path='#'
        element={
          <div className='flex h-screen w-full flex-col'>
            <div className='flex flex-1 overflow-hidden'>
              {/* Sidebar for activation */}
              <div className='w-64 bg-white border-r border-slate-200 flex flex-col'>
                <div className='p-6 border-b border-slate-200'>
                  <img src='/logo.png' alt='EduFund Logo' className='h-8' />
                </div>
                <nav className='flex-1 p-4'>
                  <div className='space-y-2'>
                    <div className='text-sm font-medium text-slate-600 mb-4'>Activation</div>
                    <div className='bg-blue-50 text-blue-700 px-3 py-2 rounded-md text-sm font-medium'>
                      Mutual Funds
                    </div>
                  </div>
                </nav>
              </div>
              {/* Main content */}
              <div className='flex-1 flex flex-col overflow-hidden'>
                <OnboardingLayout
                  onComplete={() => {
                    // Redirect to dashboard after completion
                    window.location.href = '/mutual-fund';
                  }}
                />
              </div>
            </div>
          </div>
        }
      />

      <Route
        path='#'
        element={
          <div className='flex h-screen w-full flex-col'>
            <div className='flex flex-1 overflow-hidden'>
              {/* Sidebar for activation */}
              <div className='w-64 bg-white border-r border-slate-200 flex flex-col'>
                <div className='p-6 border-b border-slate-200'>
                  <img src='/logo.png' alt='EduFund Logo' className='h-8' />
                </div>
                <nav className='flex-1 p-4'>
                  <div className='space-y-2'>
                    <div className='text-sm font-medium text-slate-600 mb-4'>Activation</div>
                    <div className='bg-blue-50 text-blue-700 px-3 py-2 rounded-md text-sm font-medium'>
                      Education Loans
                    </div>
                  </div>
                </nav>
              </div>
              {/* Main content */}
              <div className='flex-1 flex flex-col overflow-hidden'>
                <EduLoanOnboardingLayout
                  onComplete={() => {
                    // Redirect to dashboard after completion
                    window.location.href = '/edu-loan';
                  }}
                />
              </div>
            </div>
          </div>
        }
      />

      {/* ===========================================
          PROTECTED ROUTES
          Authentication required - wrapped with LayoutWrapper
          =========================================== */}
      <Route
        path='/'
        element={
          <ProtectedRoute>
            <LayoutWrapper />
          </ProtectedRoute>
        }
      >
        {/* Core pages */}
        <Route index element={<HomePage />} />
        <Route path='/profile' element={<ProfilePage />} />
        <Route path='/home' element={<HomePage />} />

        {/* ===========================================
            MUTUAL FUND ROUTES
            =========================================== */}
        <Route
          path='/mutual-fund'
          element={
            <MutualFundGuard>
              <MutualFundLanding />
            </MutualFundGuard>
          }
        />

        {/* Inactive page - accessible without guard */}
        <Route path='/mutual-fund/inactive' element={<MutualFundInactivePage />} />

        {/* Landing page - accessible without guard */}
        <Route path='/mutual-fund/learn' element={<MutualFundLearnPage />} />

        {/* Client Management */}
        <Route
          path='/mutual-fund/clients'
          element={
            <MutualFundGuard>
              <ClientsPage />
            </MutualFundGuard>
          }
        />
        <Route
          path='/mutual-fund/clients/:clientId'
          element={
            <MutualFundGuard>
              <ClientDetailPage />
            </MutualFundGuard>
          }
        />

        {/* Financial Management */}
        <Route
          path='/mutual-fund/payout'
          element={
            <MutualFundGuard>
              <PayoutPage />
            </MutualFundGuard>
          }
        />
        <Route
          path='/mutual-fund/earnings'
          element={
            <MutualFundGuard>
              <EarningsPage />
            </MutualFundGuard>
          }
        />
        <Route
          path='/mutual-fund/transactions'
          element={
            <MutualFundGuard>
              <TransactionsPage />
            </MutualFundGuard>
          }
        />

        {/* Proposals */}
        <Route
          path='/mutual-fund/proposal'
          element={
            <MutualFundGuard>
              <ProposalsPage />
            </MutualFundGuard>
          }
        />

        {/* ===========================================
            EDU LOAN ROUTES
            =========================================== */}
        <Route
          path='/edu-loan'
          element={
            <EduLoanGuard>
              <EduLoanDashboard />
            </EduLoanGuard>
          }
        />

        {/* Inactive page - accessible without guard */}
        <Route path='/edu-loan/inactive' element={<EduLoanInactivePage />} />

        {/* Landing page - accessible without guard */}
        <Route path='/edu-loan/learn' element={<EduLoanLearnPage />} />

        {/* Lead Management */}
        <Route
          path='/edu-loan/leads'
          element={
            <EduLoanGuard>
              <EduLoanLeadsPage />
            </EduLoanGuard>
          }
        />
        <Route
          path='/edu-loan/leads/new'
          element={
            <EduLoanGuard>
              <AddLeadPage />
            </EduLoanGuard>
          }
        />

        {/* Financial Management */}
        <Route
          path='/edu-loan/payout'
          element={
            <EduLoanGuard>
              <PayoutsPage />
            </EduLoanGuard>
          }
        />
        <Route
          path='/edu-loan/earnings'
          element={
            <EduLoanGuard>
              <EduLoanEarningsPage />
            </EduLoanGuard>
          }
        />

        {/* Unauthorized page */}
        <Route path='/unauthorized' element={<Unauthorized />} />

        {/* 404 Fallback */}
        <Route path='*' element={<div>Not Found</div>} />
      </Route>

      {/* ===========================================
          ADMIN ROUTES
          Separate from main app layout - uses AdminLayout
          =========================================== */}
      <Route
        path='/admin'
        element={
          <AdminGuard>
            <AdminLayout />
          </AdminGuard>
        }
      >
        <Route index element={<ExamplePage />} />
        <Route path='clients' element={<ExamplePage />} />

        {/* Loans Routes */}
        <Route path='loans/dashboard' element={<LoanDashboard />} />
        <Route path='loans/applicants' element={<LoanApplicantListing />} />
        <Route path='loans/applicants/:id' element={<LoanApplicantDetail />} />
        <Route path='loans/lenders' element={<LoanLenders />} />
        <Route path='loans/payouts' element={<LoanPayouts />} />

        {/* Mutual Funds Routes */}
        <Route path='mutual-funds/dashboard' element={<MFDashboard />} />
        <Route path='mutual-funds/clients' element={<MFClients />} />
        <Route path='mutual-funds/proposals' element={<MFProposals />} />
        <Route path='mutual-funds/transactions' element={<MFTransactions />} />
        <Route path='mutual-funds/earnings' element={<MFEarnings />} />
        <Route path='mutual-funds/payouts' element={<MFPayouts />} />

        {/* Partners Routes */}
        <Route path='partners' element={<AllPartners />} />
        <Route path='partners/performance' element={<PartnerPerformance />} />
      </Route>
    </Routes>
  );
}
