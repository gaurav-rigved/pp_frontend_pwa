import { Route, Routes } from 'react-router-dom';

// Layout components
import LayoutWrapper from '@/components/layouts/layout-wrapper';
import ProtectedRoute from '@/components/ProtectedRoute';
import PublicRoute from '@/components/PublicRoute';

// Auth pages
import Login from '../features/auth/pages/login';
import SignUp from '../features/auth/pages/signup';
import AdminLogin from '../features/auth/pages/admin-login';

// Home page
import HomePage from '../features/home/pages/home';

// Profile page
import ProfilePage from '../features/profile/pages/profile';

// Mutual Fund pages
import MutualFundLanding from '../features/mutual-fund/pages/dashbaord';
import ClientsPage from '../features/mutual-fund/pages/clients';
import ClientDetailPage from '../features/mutual-fund/pages/client-detail';
import PayoutPage from '../features/mutual-fund/pages/payout';
import EarningsPage from '../features/mutual-fund/pages/earnings';
import TransactionsPage from '../features/mutual-fund/pages/transactions';
import ProposalsPage from '../features/mutual-fund/pages/proposals';
import OnboardingLayout from '../features/mutual-fund/components/onboarding/OnboardingLayout';

// Edu Loan pages
import EduLoanDashboard from '../features/edu-loan/pages/dashboard';
import EduLoanLeadsPage from '../features/edu-loan/pages/leads';
import AddLeadPage from '../features/edu-loan/pages/add-lead';
import PayoutsPage from '../features/edu-loan/pages/payouts';
import EduLoanEarningsPage from '../features/edu-loan/pages/earnings';
import EduLoanOnboardingLayout from '../features/edu-loan/components/onboarding/OnboardingLayout';

// Protection components
import MutualFundGuard from '../features/mutual-fund/components/MutualFundGuard';
import MutualFundInactivePage from '../features/mutual-fund/pages/inactive';
import EduLoanGuard from '../features/edu-loan/components/EduLoanGuard';
import EduLoanInactivePage from '../features/edu-loan/pages/inactive';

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
      <Route
        path='/admin-login'
        element={
          <PublicRoute>
            <AdminLogin />
          </PublicRoute>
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

        {/* Activation flow - accessible without guard */}
        <Route
          path='/mutual-fund/activate'
          element={
            <OnboardingLayout
              onComplete={() => {
                // Redirect to dashboard after completion
                window.location.href = '/mutual-fund';
              }}
            />
          }
        />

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

        {/* Activation flow - accessible without guard */}
        <Route
          path='/edu-loan/activate'
          element={
            <EduLoanOnboardingLayout
              onComplete={() => {
                // Redirect to dashboard after completion
                window.location.href = '/edu-loan';
              }}
            />
          }
        />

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

        {/* 404 Fallback */}
        <Route path='*' element={<div>Not Found</div>} />
      </Route>
    </Routes>
  );
}
