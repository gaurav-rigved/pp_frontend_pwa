import { useAuthStore } from '@/store/useAuthStore';
import {
  authService,
  type ApiResponse,
  type RefreshTokenResponse,
} from '@/modules/partner/features/auth/services/auth.service';

class TokenManager {
  private isRefreshing = false;
  private refreshPromise: Promise<string | null> | null = null;

  /**
   * Attempts to refresh the access token using the stored refresh token
   * Returns the new access token or null if refresh failed
   */
  async refreshAccessToken(): Promise<string | null> {
    // If already refreshing, return the existing promise
    if (this.isRefreshing && this.refreshPromise) {
      return this.refreshPromise;
    }

    const { refreshToken } = useAuthStore.getState();

    if (!refreshToken) {
      console.warn('No refresh token available');
      return null;
    }

    this.isRefreshing = true;
    this.refreshPromise = this.performRefresh(refreshToken);

    try {
      const newAccessToken = await this.refreshPromise;
      return newAccessToken;
    } finally {
      this.isRefreshing = false;
      this.refreshPromise = null;
    }
  }

  private async performRefresh(refreshToken: string): Promise<string | null> {
    try {
      console.log('🔄 Attempting to refresh access token...');

      const response: ApiResponse<RefreshTokenResponse> =
        await authService.refreshToken(refreshToken);

      if (response.success && response.data) {
        const { accessToken, refreshToken: newRefreshToken } = response.data;

        // Update tokens in store
        useAuthStore.getState().setTokens(accessToken, newRefreshToken);

        console.log('✅ Token refresh successful');
        return accessToken;
      } else {
        console.error('❌ Token refresh failed - invalid response:', response);
        return null;
      }
    } catch (error) {
      console.error('❌ Token refresh failed with error:', error);
      return null;
    }
  }

  /**
   * Checks if a JWT token is expired
   */
  isTokenExpired(token: string): boolean {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const currentTime = Math.floor(Date.now() / 1000);

      // Check if token expires within the next 2 minutes (120 seconds)
      // This provides a buffer to prevent requests with nearly-expired tokens
      return payload.exp <= currentTime + 120;
    } catch {
      // If we can't parse the token, consider it expired
      return true;
    }
  }

  /**
   * Gets token expiry information
   */
  getTokenExpiry(token: string): { expiresAt: Date | null; isExpired: boolean } {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const expiresAt = new Date(payload.exp * 1000);
      const isExpired = this.isTokenExpired(token);

      return { expiresAt, isExpired };
    } catch {
      return { expiresAt: null, isExpired: true };
    }
  }

  /**
   * Gets a valid access token, refreshing if necessary
   */
  async getValidAccessToken(): Promise<string | null> {
    const { token } = useAuthStore.getState();

    if (!token) {
      console.log('🔍 No access token available');
      return null;
    }

    // If token is not expired, return it
    if (!this.isTokenExpired(token)) {
      return token;
    }

    const { expiresAt } = this.getTokenExpiry(token);
    console.log(`🔄 Access token expired at ${expiresAt?.toISOString()}, attempting refresh...`);

    // Token is expired, try to refresh
    const newToken = await this.refreshAccessToken();

    if (!newToken) {
      // Refresh failed, logout user
      console.log('🚪 Refresh failed, logging out user');
      useAuthStore.getState().logout();

      // Redirect to login page if we're not already there
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }

    return newToken;
  }

  /**
   * Handles 401 responses by attempting token refresh
   */
  async handle401Response(): Promise<string | null> {
    console.log('🔒 Received 401 response, attempting token refresh...');

    const newToken = await this.refreshAccessToken();

    if (!newToken) {
      // Refresh failed, logout user
      console.log('🚪 Token refresh failed, logging out user');
      useAuthStore.getState().logout();

      // Redirect to login page if we're not already there
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }

    return newToken;
  }
}

// Export singleton instance
export const tokenManager = new TokenManager();
