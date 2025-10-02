// Auth store synchronization utility
import { useAuthStore as usePartnerAuthStore } from '../store/useAuthStore';
import { useAuthStore as useGlobalAuthStore } from '../../store/useAuthStore';

/**
 * Syncs authentication state between partner and global stores
 * This ensures backward compatibility with existing ProtectedRoute components
 */
export const syncAuthStores = {
  /**
   * Update both stores after successful login
   */
  setAuthData: (authData: {
    accessToken: string;
    refreshToken: string;
    expiresIn: string;
    user: {
      userId: string;
      email: string;
      mobile: string;
      username: string;
      firstName: string;
      lastName: string;
      fullName: string;
      userType: string;
      lastLogin: string;
    };
  }) => {
    // Update partner store
    usePartnerAuthStore.getState().setTokens({
      accessToken: authData.accessToken,
      refreshToken: authData.refreshToken,
      expiresIn: authData.expiresIn,
    });
    usePartnerAuthStore.getState().setUser(authData.user);

    // Update global store for backward compatibility
    useGlobalAuthStore.getState().setToken(authData.accessToken);
    useGlobalAuthStore.getState().setUser({
      id: authData.user.userId,
      name: authData.user.fullName,
      email: authData.user.email,
    });
  },

  /**
   * Clear both stores on logout
   */
  clearAuthData: () => {
    usePartnerAuthStore.getState().logout();
    useGlobalAuthStore.getState().logout();
  },

  /**
   * Get current auth state (prioritizes partner store)
   */
  getAuthState: () => {
    const partnerAuth = usePartnerAuthStore.getState();
    const globalAuth = useGlobalAuthStore.getState();

    return {
      isAuthenticated:
        !!(partnerAuth.accessToken && partnerAuth.user) || !!(globalAuth.token && globalAuth.user),
      user: partnerAuth.user || globalAuth.user,
      token: partnerAuth.accessToken || globalAuth.token,
      isRefreshing: partnerAuth.isRefreshing,
    };
  },
};
