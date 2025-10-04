import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { jwtDecode } from 'jwt-decode';
import { clearBasicProfileDetails } from '@/utils/profileStorage';

type JwtPayload = {
  sub?: string;
  userId?: string;
  name?: string;
  firstName?: string;
  email?: string;
  role?: string;
  userType?: string;
  isAdmin?: boolean;
  permissions?: string[];
  [key: string]: unknown;
};

type User = {
  id: string;
  name?: string;
  email?: string;
  role?: string;
  isAdmin?: boolean;
  permissions?: string[];
} | null;

type AuthState = {
  token: string | null;
  refreshToken: string | null;
  user: User;
  isAdmin: boolean;
  setTokens: (accessToken: string | null, refreshToken?: string | null) => void;
  setToken: (token: string | null) => void;
  setUser: (user: User) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    set => ({
      token: null,
      refreshToken: null,
      user: null,
      isAdmin: false,
      setTokens: (accessToken, refreshTokenValue) => {
        let user: User = null;
        let isAdmin = false;
        if (accessToken) {
          try {
            const payload = jwtDecode<JwtPayload>(accessToken);
            user = {
              id: String(payload.sub ?? ''),
              name: typeof payload.name === 'string' ? payload.name : undefined,
              email: typeof payload.email === 'string' ? payload.email : undefined,
              role: typeof payload.role === 'string' ? payload.role : undefined,
              isAdmin: Boolean(payload.isAdmin),
              permissions: Array.isArray(payload.permissions) ? payload.permissions : undefined,
            };
            isAdmin =
              Boolean(payload.isAdmin) ||
              payload.role === 'ADMIN' ||
              (Array.isArray(payload.permissions) && payload.permissions.includes('ADMIN'));
          } catch {
            user = null;
            isAdmin = false;
          }
        }
        set({
          token: accessToken,
          refreshToken: refreshTokenValue ?? null,
          user,
          isAdmin,
        });
      },
      setToken: token => {
        let user: User = null;
        let isAdmin = false;
        if (token) {
          try {
            // Try JWT decode first (for real JWT tokens)
            const payload = jwtDecode<JwtPayload>(token);
            user = {
              id: String(payload.sub ?? payload.userId ?? ''),
              name:
                typeof payload.name === 'string'
                  ? payload.name
                  : typeof payload.firstName === 'string'
                    ? payload.firstName
                    : undefined,
              email: typeof payload.email === 'string' ? payload.email : undefined,
              role:
                typeof payload.role === 'string'
                  ? payload.role
                  : typeof payload.userType === 'string'
                    ? payload.userType
                    : undefined,
              isAdmin: Boolean(payload.isAdmin),
              permissions: Array.isArray(payload.permissions) ? payload.permissions : undefined,
            };
            // Check multiple fields for admin status
            isAdmin =
              Boolean(payload.isAdmin) ||
              payload.role === 'ADMIN' ||
              payload.userType === 'admin' ||
              (Array.isArray(payload.permissions) && payload.permissions.includes('ADMIN'));
          } catch {
            // If JWT decode fails, try base64 decode (for mock admin tokens)
            try {
              const payload = JSON.parse(atob(token)) as JwtPayload;
              user = {
                id: String(payload.sub ?? payload.userId ?? ''),
                name:
                  typeof payload.name === 'string'
                    ? payload.name
                    : typeof payload.firstName === 'string'
                      ? payload.firstName
                      : undefined,
                email: typeof payload.email === 'string' ? payload.email : undefined,
                role:
                  typeof payload.role === 'string'
                    ? payload.role
                    : typeof payload.userType === 'string'
                      ? payload.userType
                      : undefined,
                isAdmin: Boolean(payload.isAdmin),
                permissions: Array.isArray(payload.permissions) ? payload.permissions : undefined,
              };
              isAdmin =
                Boolean(payload.isAdmin) ||
                payload.role === 'ADMIN' ||
                payload.userType === 'admin' ||
                (Array.isArray(payload.permissions) && payload.permissions.includes('ADMIN'));
            } catch {
              user = null;
              isAdmin = false;
            }
          }
        }
        set({ token, user, isAdmin });
      },
      setUser: user => set({ user }),
      logout: () => {
        clearBasicProfileDetails();
        set({ token: null, refreshToken: null, user: null, isAdmin: false });
      },
    }),
    {
      name: 'auth',
      storage: {
        getItem: (name: string) => {
          try {
            const item = localStorage.getItem(name);
            return item ? JSON.parse(item) : null;
          } catch {
            return null;
          }
        },
        setItem: (name: string, value: unknown) => {
          try {
            localStorage.setItem(name, JSON.stringify(value));
          } catch {
            // ignore errors
          }
        },
        removeItem: (name: string) => {
          try {
            localStorage.removeItem(name);
          } catch {
            // ignore errors
          }
        },
      },
      partialize: (state: AuthState) => ({
        token: state.token,
        refreshToken: state.refreshToken,
      }),
      onRehydrateStorage: () => state => {
        const token = state?.token ?? null;
        const refreshToken = state?.refreshToken ?? null;
        let user: User = null;
        let isAdmin = false;
        if (token) {
          try {
            // Try JWT decode first (for real JWT tokens)
            const payload = jwtDecode<JwtPayload>(token);
            user = {
              id: String(payload.sub ?? payload.userId ?? ''),
              name:
                typeof payload.name === 'string'
                  ? payload.name
                  : typeof payload.firstName === 'string'
                    ? payload.firstName
                    : undefined,
              email: typeof payload.email === 'string' ? payload.email : undefined,
              role:
                typeof payload.role === 'string'
                  ? payload.role
                  : typeof payload.userType === 'string'
                    ? payload.userType
                    : undefined,
              isAdmin: Boolean(payload.isAdmin),
              permissions: Array.isArray(payload.permissions) ? payload.permissions : undefined,
            };
            // Check multiple fields for admin status
            isAdmin =
              Boolean(payload.isAdmin) ||
              payload.role === 'ADMIN' ||
              payload.userType === 'admin' ||
              (Array.isArray(payload.permissions) && payload.permissions.includes('ADMIN'));
          } catch {
            // If JWT decode fails, try base64 decode (for mock admin tokens)
            try {
              const payload = JSON.parse(atob(token)) as JwtPayload;
              user = {
                id: String(payload.sub ?? payload.userId ?? ''),
                name:
                  typeof payload.name === 'string'
                    ? payload.name
                    : typeof payload.firstName === 'string'
                      ? payload.firstName
                      : undefined,
                email: typeof payload.email === 'string' ? payload.email : undefined,
                role:
                  typeof payload.role === 'string'
                    ? payload.role
                    : typeof payload.userType === 'string'
                      ? payload.userType
                      : undefined,
                isAdmin: Boolean(payload.isAdmin),
                permissions: Array.isArray(payload.permissions) ? payload.permissions : undefined,
              };
              isAdmin =
                Boolean(payload.isAdmin) ||
                payload.role === 'ADMIN' ||
                payload.userType === 'admin' ||
                (Array.isArray(payload.permissions) && payload.permissions.includes('ADMIN'));
            } catch {
              user = null;
              isAdmin = false;
            }
          }
        }
        useAuthStore.setState({ user, isAdmin, refreshToken });
      },
    }
  )
);

const initialToken = useAuthStore.getState().token;
if (initialToken) {
  useAuthStore.getState().setToken(initialToken);
}

export default useAuthStore;
