import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '@/store/useAuthStore';
import { authService, type AuthTokenResponse, type ApiResponse } from '../services/auth.service';
import { useToast } from '@/hooks/useToast';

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
        const { user, accessToken, refreshToken } = response.data;

        // Set tokens in store
        authStore.setTokens(accessToken, refreshToken);

        // Set user data - map to match auth store structure
        authStore.setUser({
          id: user.userId,
          name: user.fullName,
          email: user.email,
          role: user.userType,
          isAdmin: user.userType === 'ADMIN',
        });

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
      const { token } = authStore;
      if (token) {
        try {
          await authService.logout();
        } catch (error) {
          // Even if logout API fails, we should still clear local data
          console.warn('Logout API failed, but clearing local data:', error);
        }
      }
    },
    onSettled: () => {
      // Always clear local data regardless of API response
      authStore.logout();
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
        const { accessToken, refreshToken } = response.data;
        authStore.setTokens(accessToken, refreshToken);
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
    token: authStore.token,
    refreshToken: authStore.refreshToken,
    isAuthenticated: !!authStore.token && !!authStore.user,

    // Actions
    login: loginMutation.mutateAsync,
    logout: logoutMutation.mutateAsync,
    refreshTokens: refreshTokenMutation.mutateAsync,

    // Mutation states
    isLoggingIn: loginMutation.isPending,
    isLoggingOut: logoutMutation.isPending,

    // Direct store actions (for use in components)
    setToken: authStore.setToken,
    setTokens: authStore.setTokens,
    setUser: authStore.setUser,
  };
};

export default useAuth;
