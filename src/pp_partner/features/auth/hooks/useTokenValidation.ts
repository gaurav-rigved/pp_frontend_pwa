import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '../../../store/useAuthStore';
import { authService } from '../services/auth.service';

export const useTokenValidation = () => {
  const authStore = useAuthStore();
  const queryClient = useQueryClient();

  const tokenValidationQuery = useQuery({
    queryKey: ['token-validation', authStore.accessToken],
    queryFn: async () => {
      if (!authStore.accessToken) {
        throw new Error('No access token available');
      }

      const response = await authService.verifyToken(authStore.accessToken);
      return response;
    },
    enabled: !!authStore.accessToken && !authStore.isRefreshing,
    retry: false,
    refetchOnWindowFocus: false,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });

  const invalidateTokenValidation = () => {
    queryClient.invalidateQueries({ queryKey: ['token-validation'] });
  };

  return {
    isValidating: tokenValidationQuery.isLoading,
    isTokenValid: tokenValidationQuery.isSuccess,
    validationError: tokenValidationQuery.error,
    invalidateTokenValidation,
  };
};

export default useTokenValidation;
