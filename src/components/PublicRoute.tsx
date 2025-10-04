import { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '@/store/useAuthStore';

interface PublicRouteProps {
  children: ReactNode;
}

export default function PublicRoute({ children }: PublicRouteProps) {
  const { token, isAdmin } = useAuthStore();

  // If already authenticated, redirect based on role
  if (token) {
    // Redirect admins to admin dashboard
    if (isAdmin) {
      return <Navigate to='/admin/loans/dashboard' replace />;
    }
    // Redirect partners to home
    return <Navigate to='/' replace />;
  }

  // If not authenticated, render the public content
  return <>{children}</>;
}
