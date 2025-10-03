import { Navigate } from 'react-router-dom';
import { useProfile } from '@/modules/partner/features/profile/hooks/useProfile';
import { useAuthStore } from '@/store/useAuthStore';

interface AdminGuardProps {
  children: React.ReactNode;
}

export function AdminGuard({ children }: AdminGuardProps) {
  const { data: profile, isLoading } = useProfile();
  const { token } = useAuthStore();

  // Check admin privileges from JWT token first (for admin login)
  let isAdmin = false;
  let isAdminToken = false;

  if (token) {
    try {
      const decodedToken = JSON.parse(atob(token));
      isAdmin = decodedToken.role === 'ADMIN' || 
                decodedToken.isAdmin === true ||
                decodedToken.permissions?.includes('ADMIN');
      isAdminToken = isAdmin;
    } catch (error) {
      // Token is invalid, continue to check profile
    }
  }

  // If we have an admin token, skip profile check
  if (isAdminToken) {
    return <>{children}</>;
  }

  // Show loading state while checking profile (only for partner admin users)
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // Check profile data for admin privileges (for partner with admin role)
  isAdmin = profile?.partner?.profile?.role === 'ADMIN' || 
            profile?.partner?.profile?.isAdmin === true ||
            (profile?.partner?.profile?.permissions?.includes('ADMIN') ?? false);

  if (!isAdmin) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <>{children}</>;
}

export default AdminGuard;
