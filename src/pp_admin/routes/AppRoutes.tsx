import { Route, Routes, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

import { AdminAppSidebar } from '@/components/layouts/admin-sidebar';
import AdminDashboard from '../features/example/ExamplePage';
import LoanDashboard from '../features/loans/LoanDashboard';
import LoanApplicantListing from '../features/loans/LoanApplicantListing';
import LoanApplicantDetail from '../features/loans/LoanApplicantDetail';
import CampaignsPage from '../features/campaigns/CampaignsPage';
import UsersPage from '../features/users/UsersPage';
import SettingsPage from '../features/settings/SettingsPage';

// Placeholder components for new routes
const MutualFundsDashboard = () => (
  <div className='space-y-6'>
    <div>
      <h1 className='text-3xl font-bold'>Mutual Funds Dashboard</h1>
      <p className='text-muted-foreground'>Manage mutual fund operations</p>
    </div>
  </div>
);

const MutualFundsClients = () => (
  <div className='space-y-6'>
    <div>
      <h1 className='text-3xl font-bold'>Mutual Funds Clients</h1>
      <p className='text-muted-foreground'>Manage mutual fund clients</p>
    </div>
  </div>
);

const LoanLenders = () => (
  <div className='space-y-6'>
    <div>
      <h1 className='text-3xl font-bold'>Lenders</h1>
      <p className='text-muted-foreground'>Manage loan lenders</p>
    </div>
  </div>
);

const LoanPayouts = () => (
  <div className='space-y-6'>
    <div>
      <h1 className='text-3xl font-bold'>Payouts</h1>
      <p className='text-muted-foreground'>Manage loan payouts</p>
    </div>
  </div>
);

const PartnersPage = () => (
  <div className='space-y-6'>
    <div>
      <h1 className='text-3xl font-bold'>All Partners</h1>
      <p className='text-muted-foreground'>Manage all partners</p>
    </div>
  </div>
);

const PartnersPerformance = () => (
  <div className='space-y-6'>
    <div>
      <h1 className='text-3xl font-bold'>Partner Performance</h1>
      <p className='text-muted-foreground'>View partner performance metrics</p>
    </div>
  </div>
);

function AdminGuard({ children }: { children: React.ReactNode }) {
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);

  useEffect(() => {
    const adminToken = localStorage.getItem('admin_token');
    const userRole = localStorage.getItem('user_role');

    // Check if admin token exists and user role is admin
    setIsAdmin(adminToken === 'admin_session_token' && userRole === 'admin');
  }, []);

  if (isAdmin === null) {
    return <div>Loading...</div>; // Or a loading spinner
  }

  if (!isAdmin) {
    return <Navigate to='/admin-login' replace />;
  }

  return <>{children}</>;
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route
        path='/'
        element={
          <AdminGuard>
            <AdminAppSidebar />
          </AdminGuard>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path='example' element={<AdminDashboard />} />
        <Route path='loans/dashboard' element={<LoanDashboard />} />
        <Route path='loans/applicants' element={<LoanApplicantListing />} />
        <Route path='loans/applicants/:id' element={<LoanApplicantDetail />} />
        <Route path='loans/lenders' element={<LoanLenders />} />
        <Route path='loans/payouts' element={<LoanPayouts />} />
        <Route path='mutual-funds/dashboard' element={<MutualFundsDashboard />} />
        <Route path='mutual-funds/clients' element={<MutualFundsClients />} />
        <Route path='campaigns' element={<CampaignsPage />} />
        <Route path='partners' element={<PartnersPage />} />
        <Route path='partners/performance' element={<PartnersPerformance />} />
        <Route path='users' element={<UsersPage />} />
        <Route path='settings' element={<SettingsPage />} />

        <Route path='*' element={<div>Not Found</div>} />
      </Route>
    </Routes>
  );
}
