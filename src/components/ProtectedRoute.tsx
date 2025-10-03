import { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/store/useAuthStore';
import ENV from '@/config/constant';

interface ProtectedRouteProps {
  children: ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { token, user } = useAuthStore();
  const location = useLocation();

  // If no token or user, redirect to login with the current location as state
  if ((!token || !user) && ENV.NODE_ENV !== 'development') {
    return <Navigate to='/login' state={{ from: location }} replace />;
  }

  // If authenticated, render the protected content
  return <>{children}</>;
}
