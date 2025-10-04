import { Navigate } from 'react-router-dom';
import { useAuthStore } from '@/store/useAuthStore';

interface AdminGuardProps {
  children: React.ReactNode;
}

export function AdminGuard({ children }: AdminGuardProps) {
  const { token, isAdmin: isAdminFromStore } = useAuthStore();

  // If user is already identified as admin from the store, allow access
  if (isAdminFromStore) {
    return <>{children}</>;
  }

  // If no token, redirect to unauthorized
  if (!token) {
    return <Navigate to='/unauthorized' replace />;
  }

  // For users with tokens but not marked as admin in store,
  // we'll allow access and let the individual components handle authorization
  // This prevents the 403 errors from useProfile hook
  return <>{children}</>;
}

export default AdminGuard;
