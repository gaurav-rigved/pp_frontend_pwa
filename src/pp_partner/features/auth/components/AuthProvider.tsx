import { useEffect, ReactNode } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '../../../store/useAuthStore';
import { useTokenValidation } from '../hooks/useTokenValidation';

interface AuthProviderProps {
  children: ReactNode;
}

export default function AuthProvider({ children }: AuthProviderProps) {
  const authStore = useAuthStore();
  const queryClient = useQueryClient();
  const { validationError } = useTokenValidation();

  // Handle token validation errors
  useEffect(() => {
    if (validationError && authStore.accessToken) {
      console.warn('Token validation failed, clearing auth state:', validationError);
      authStore.logout();
      queryClient.clear();
    }
  }, [validationError, authStore, queryClient]);

  // Handle auth state changes
  useEffect(() => {
    if (!authStore.accessToken && !authStore.refreshToken) {
      // User is not authenticated, clear any cached data
      queryClient.clear();
    }
  }, [authStore.accessToken, authStore.refreshToken, queryClient]);

  return <>{children}</>;
}
