import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { jwtDecode } from 'jwt-decode';
import { clearBasicProfileDetails } from '@/utils/profileStorage';
import { createSecureJSONStorage } from '@/utils/secureZustandStorage';

type JwtPayload = {
  sub?: string;
  name?: string;
  email?: string;
  [key: string]: unknown;
};

type User = {
  id: string;
  name?: string;
  email?: string;
} | null;

type AuthState = {
  token: string | null;
  user: User;
  setToken: (token: string | null) => void;
  setUser: (user: User) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    set => ({
      token: null,
      user: null,
      setToken: token => {
        let user: User = null;
        if (token) {
          try {
            const payload = jwtDecode<JwtPayload>(token);
            user = {
              id: String(payload.sub ?? ''),
              name: typeof payload.name === 'string' ? payload.name : undefined,
              email: typeof payload.email === 'string' ? payload.email : undefined,
            };
          } catch {
            user = null;
          }
        }
        set({ token, user });
      },
      setUser: user => set({ user }),
      logout: () => {
        clearBasicProfileDetails();
        set({ token: null, user: null });
      },
    }),
    {
      name: 'auth',
      storage: createSecureJSONStorage(),
      partialize: state => ({ token: state.token }),
      onRehydrateStorage: () => state => {
        const token = state?.token ?? null;
        let user: User = null;
        if (token) {
          try {
            const payload = jwtDecode<JwtPayload>(token);
            user = {
              id: String(payload.sub ?? ''),
              name: typeof payload.name === 'string' ? payload.name : undefined,
              email: typeof payload.email === 'string' ? payload.email : undefined,
            };
          } catch {
            user = null;
          }
        }
        useAuthStore.setState({ user });
      },
    }
  )
);

const initialToken = useAuthStore.getState().token;
if (initialToken) {
  useAuthStore.getState().setToken(initialToken);
}

export default useAuthStore;
