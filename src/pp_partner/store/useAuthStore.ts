import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { jwtDecode } from 'jwt-decode';
import { clearBasicProfileDetails } from '../utils/profileStorage';

type JwtPayload = {
  userId?: string;
  sub?: string;
  email?: string;
  username?: string;
  firstName?: string;
  lastName?: string;
  fullName?: string;
  userType?: string;
  [key: string]: unknown;
};

type User = {
  userId: string;
  email: string;
  mobile: string;
  username: string;
  firstName: string;
  lastName: string;
  fullName: string;
  userType: string;
  lastLogin: string;
} | null;

type AuthTokens = {
  accessToken: string;
  refreshToken: string;
  expiresIn: string;
};

type AuthState = {
  accessToken: string | null;
  refreshToken: string | null;
  user: User;
  isRefreshing: boolean;
  setTokens: (tokens: AuthTokens) => void;
  setUser: (user: User) => void;
  setIsRefreshing: (isRefreshing: boolean) => void;
  logout: () => void;
  clearTokens: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    set => ({
      accessToken: null,
      refreshToken: null,
      user: null,
      isRefreshing: false,
      setTokens: ({ accessToken, refreshToken }) => {
        let user: User = null;
        if (accessToken) {
          try {
            const payload = jwtDecode<JwtPayload>(accessToken);
            // Extract user info from token payload if user is not set separately
            if (payload.userId) {
              user = {
                userId: payload.userId,
                email: payload.email || '',
                mobile: '', // Will be set separately when we have full user data
                username: payload.username || '',
                firstName: payload.firstName || '',
                lastName: payload.lastName || '',
                fullName: payload.fullName || '',
                userType: payload.userType || '',
                lastLogin: new Date().toISOString(),
              };
            }
          } catch {
            user = null;
          }
        }
        set({ accessToken, refreshToken, user: user || useAuthStore.getState().user });
      },
      setUser: user => set({ user }),
      setIsRefreshing: isRefreshing => set({ isRefreshing }),
      logout: () => {
        clearBasicProfileDetails();
        set({ accessToken: null, refreshToken: null, user: null, isRefreshing: false });
      },
      clearTokens: () => {
        set({ accessToken: null, refreshToken: null, isRefreshing: false });
      },
    }),
    {
      name: 'partner-auth',
      storage: createJSONStorage(() => localStorage),
      partialize: state => ({
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        user: state.user,
      }),
      onRehydrateStorage: () => state => {
        // No need to decode token again on rehydration as we store user separately
        if (state?.accessToken && state?.user) {
          useAuthStore.setState({
            accessToken: state.accessToken,
            refreshToken: state.refreshToken,
            user: state.user,
          });
        }
      },
    }
  )
);

// Initialize store on load
const initialState = useAuthStore.getState();
if (initialState.accessToken && initialState.refreshToken) {
  // Store is already initialized from persistence
  console.log('Auth store initialized from localStorage');
}

export default useAuthStore;
