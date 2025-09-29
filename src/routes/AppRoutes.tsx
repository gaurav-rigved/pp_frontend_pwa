import { Route, Routes } from 'react-router-dom';
import EduLoanDashboard from '@/features/edu-loan/pages/dashboard';

import HomePage from '@/features/home/pages/home';
import MutualFundLanding from '@/features/mutual-fund/pages/dashbaord';

import SignUp from '@/features/auth/pages/signup';
import Login from '@/features/auth/pages/login';
import LayoutWrapper from '@/components/layouts/layout-wrapper';
import ProfilePage from '@/features/profile/pages/profile';
import ProtectedRoute from '@/components/ProtectedRoute';
import PublicRoute from '@/components/PublicRoute';
import ClientsPage from '@/features/mutual-fund/pages/clients';
import ClientDetailPage from '@/features/mutual-fund/pages/client-detail';

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public routes - no authentication required, but redirect if already logged in */}
      <Route
        path='/signup'
        element={
          <PublicRoute>
            <SignUp />
          </PublicRoute>
        }
      />
      <Route
        path='/login'
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />

      {/* Protected routes - authentication required */}
      <Route
        path='/'
        element={
          <ProtectedRoute>
            <LayoutWrapper />
          </ProtectedRoute>
        }
      >
        <Route path='/profile' element={<ProfilePage />} />
        <Route index element={<HomePage />} />
        <Route path='/mutual-fund' element={<MutualFundLanding />} />
        <Route path='/mutual-fund/clients' element={<ClientsPage />} />
        <Route path='/mutual-fund/clients/:clientId' element={<ClientDetailPage />} />
        <Route path='/edu-loan' element={<EduLoanDashboard />} />

        <Route path='*' element={<div>Not Found</div>} />
      </Route>
    </Routes>
  );
}
