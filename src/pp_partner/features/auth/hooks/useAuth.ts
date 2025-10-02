import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '../../../store/useAuthStore';
import { authService, type AuthTokenResponse, type ApiResponse } from '../services/auth.service';
import { useToast } from '../../../../hooks/useToast';
import { syncAuthStores } from '../../../utils/authSync';

export const useAuth = () => {
  const authStore = useAuthStore();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const loginMutation = useMutation({
    mutationFn: async ({ mobile, otp }: { mobile: string; otp: string }) => {
      return authService.verifyOtp(mobile, otp);
    },
    onSuccess: (response: ApiResponse<AuthTokenResponse>) => {
      if (response.success && response.data) {
        const { user, accessToken, refreshToken, expiresIn } = response.data;

        // Set tokens in store
        authStore.setTokens({
          accessToken,
          refreshToken,
          expiresIn,
        });

        // Set user data
        authStore.setUser(user);

        // Clear any cached data that might be user-specific
        queryClient.clear();

        toast.success(`Welcome back, ${user.firstName}!`);
      }
    },
    onError: error => {
      console.error('Login failed:', error);
      toast.error('Invalid OTP or mobile number. Please try again.');
    },
  });

  const logoutMutation = useMutation({
    mutationFn: async () => {
      // Call logout API if we have tokens
      const { accessToken } = authStore;
      if (accessToken) {
        try {
          await authService.logout();
        } catch (error) {
          // Even if logout API fails, we should still clear local data
          console.warn('Logout API failed, but clearing local data:', error);
        }
      }
    },
    onSettled: () => {
      // Always clear local data regardless of API response using sync utility
      syncAuthStores.clearAuthData();
      queryClient.clear();

      toast.success('You have been successfully logged out.');
    },
  });

  const refreshTokenMutation = useMutation({
    mutationFn: async (refreshToken: string) => {
      return authService.refreshToken(refreshToken);
    },
    onSuccess: response => {
      if (response.success && response.data) {
        const { accessToken, refreshToken, expiresIn } = response.data;
        authStore.setTokens({
          accessToken,
          refreshToken,
          expiresIn,
        });
      }
    },
    onError: () => {
      // If refresh fails, logout user
      authStore.logout();
      queryClient.clear();
    },
  });

  return {
    // State
    user: authStore.user,
    accessToken: authStore.accessToken,
    refreshToken: authStore.refreshToken,
    isAuthenticated: !!authStore.accessToken && !!authStore.user,
    isRefreshing: authStore.isRefreshing,

    // Actions
    login: loginMutation.mutateAsync,
    logout: logoutMutation.mutateAsync,
    refreshTokens: refreshTokenMutation.mutateAsync,

    // Mutation states
    isLoggingIn: loginMutation.isPending,
    isLoggingOut: logoutMutation.isPending,

    // Direct store actions (for use in components)
    setTokens: authStore.setTokens,
    setUser: authStore.setUser,
  };
};

export default useAuth;
