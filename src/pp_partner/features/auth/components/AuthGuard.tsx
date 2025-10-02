import { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../../store/useAuthStore';

interface AuthGuardProps {
  children: ReactNode;
  redirectTo?: string;
  requireAuth?: boolean;
}

/**
 * AuthGuard component to protect routes that require authentication
 *
 * @param children - Components to render if authenticated
 * @param redirectTo - Path to redirect to if not authenticated (default: /auth/login)
 * @param requireAuth - Whether authentication is required (default: true)
 */
export default function AuthGuard({
  children,
  redirectTo = '/auth/login',
  requireAuth = true,
}: AuthGuardProps) {
  const { accessToken, user, isRefreshing } = useAuthStore();
  const location = useLocation();

  const isAuthenticated = !!accessToken && !!user;

  // Show loading state while refreshing tokens
  if (isRefreshing) {
    return (
      <div className='flex items-center justify-center min-h-screen'>
        <div className='animate-spin rounded-full h-8 w-8 border-b-2 border-[color:var(--ef-primary)]'></div>
      </div>
    );
  }

  // If authentication is required but user is not authenticated
  if (requireAuth && !isAuthenticated) {
    return <Navigate to={redirectTo} state={{ from: location }} replace />;
  }

  // If user is authenticated but trying to access auth pages, redirect to home
  if (!requireAuth && isAuthenticated && location.pathname.includes('/auth/')) {
    return <Navigate to='/' replace />;
  }

  return <>{children}</>;
}
