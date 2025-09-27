import { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/store/useAuthStore';
import ENV from '@/config/constant';
interface ProtectedRouteProps {
  children: ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { token } = useAuthStore();
  const location = useLocation();

  // If no token, redirect to login with the current location as state
  if (!token && ENV.NODE_ENV !== 'development') {
    return <Navigate to='/login' state={{ from: location }} replace />;
  }

  // If authenticated, render the protected content
  return <>{children}</>;
}
