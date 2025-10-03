# EduFund Partner Frontend - Coding Rules & Guidelines

## Table of Contents
1. [Project Overview](#project-overview)
2. [Code Organization](#code-organization)
3. [TypeScript Guidelines](#typescript-guidelines)
4. [React & Component Guidelines](#react--component-guidelines)
5. [Styling Guidelines](#styling-guidelines)
6. [State Management](#state-management)
7. [API & Data Fetching](#api--data-fetching)
8. [Testing Guidelines](#testing-guidelines)
9. [Git & Version Control](#git--version-control)
10. [Performance Guidelines](#performance-guidelines)
11. [Security Guidelines](#security-guidelines)

## Project Overview

This project is a React TypeScript application for the EduFund partner platform using:
- **React 19** with functional components and hooks
- **TypeScript** with strict mode enabled
- **Vite** for build tooling
- **Tailwind CSS** with shadcn/ui components
- **Zustand** for client state management
- **TanStack Query** for server state management
- **Zod** for schema validation
- **Axios** for HTTP requests

## Code Organization

### Directory Structure
```
src/
├── components/
│   ├── layouts/          # Layout components (header, sidebar, etc.)
│   └── ui/               # Reusable UI components (shadcn/ui)
├── features/             # Feature-based organization
│   └── <feature>/
│       ├── components/   # Feature-specific components
│       ├── pages/        # Page components
│       └── types/        # TypeScript types and Zod schemas
├── hooks/                # Custom React hooks
├── lib/                  # Utility libraries
├── store/                # Zustand stores
├── utils/                # Utility functions and API client
├── config/               # Configuration files
└── routes/               # Route definitions
```

### File Naming Conventions
- **Components**: PascalCase (`LoginForm.tsx`, `UserProfile.tsx`)
- **Hooks**: camelCase with `use` prefix (`useAuth.ts`, `useMobile.ts`)
- **Types**: PascalCase with descriptive names (`LoginFormData.ts`, `User.ts`)
- **Utils**: camelCase (`api.ts`, `utils.ts`)
- **Stores**: camelCase with `use` prefix (`useAuthStore.ts`)

### Import Organization
```typescript
// 1. React imports
import React from 'react';

// 2. Third-party libraries (alphabetical)
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

// 3. UI components (alphabetical)
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

// 4. Custom components (alphabetical)
import LoginForm from '@/features/auth/components/login-form';

// 5. Types and schemas
import type { LoginFormData } from '@/features/auth/types/login';

// 6. Hooks and utilities
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/store/useAuthStore';
```

## TypeScript Guidelines

### Type Definitions
- Always use explicit types for function parameters and return values
- Prefer interfaces over types for object shapes
- Use union types for related constants
- Leverage utility types (`Partial<T>`, `Pick<T, K>`, `Omit<T, K>`)

```typescript
// ✅ Good
interface User {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
}

type UserForm = Omit<User, 'id' | 'createdAt'>;
type UserUpdate = Partial<UserForm>;

// ❌ Avoid
type User = {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
};
```

### Zod Schemas
- Define schemas alongside types in `types/` directory
- Use schemas for runtime validation
- Keep schema names consistent with type names

```typescript
// types/user.ts
import { z } from 'zod';

export const UserSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  email: z.string().email(),
  createdAt: z.date(),
});

export type User = z.infer<typeof UserSchema>;
export type UserForm = z.infer<typeof UserSchema.omit({ id: true, createdAt: true })>;
```

## React & Component Guidelines

### Component Structure
- Use functional components with hooks
- Prefer named exports over default exports
- Keep components focused on a single responsibility
- Extract complex logic into custom hooks

```typescript
// ✅ Good
export function UserProfile({ userId }: { userId: string }) {
  const { data: user, isLoading } = useUser(userId);

  if (isLoading) return <UserProfileSkeleton />;
  if (!user) return <NotFound />;

  return (
    <div className="space-y-4">
      <UserHeader user={user} />
      <UserDetails user={user} />
    </div>
  );
}

// ❌ Avoid
export default function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUser(userId).then(setUser).finally(() => setLoading(false));
  }, [userId]);

  // ... rest of component
}
```

### Props & State
- Use descriptive prop names
- Provide default values when appropriate
- Destructure props in function parameters
- Keep state as local as possible

```typescript
// ✅ Good
interface ButtonProps {
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  onClick,
  children
}: ButtonProps) {
  // Implementation
}

// ❌ Avoid
export function Button(props) {
  const { variant, size, disabled, onClick, children } = props;
  // Implementation
}
```

### Event Handlers
- Use arrow functions or `useCallback` for event handlers
- Prefix handler names with `handle` or `on`
- Keep handlers concise

```typescript
// ✅ Good
export function LoginForm() {
  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
  }, []);

  return (
    <form onSubmit={handleSubmit}>
      {/* Form fields */}
    </form>
  );
}
```

## Styling Guidelines

### Tailwind CSS
- Use Tailwind utility classes
- Leverage the `cn()` utility for conditional classes
- Follow mobile-first responsive design
- Use consistent spacing scale

```typescript
// ✅ Good
import { cn } from '@/lib/utils';

interface CardProps {
  className?: string;
  children: React.ReactNode;
}

export function Card({ className, children }: CardProps) {
  return (
    <div className={cn(
      'rounded-lg border bg-card text-card-foreground shadow-sm',
      className
    )}>
      {children}
    </div>
  );
}

// ❌ Avoid
export function Card({ className, children }) {
  return (
    <div className={`rounded-lg border bg-card text-card-foreground shadow-sm ${className || ''}`}>
      {children}
    </div>
  );
}
```

### CSS Variables & Theme
- Use CSS custom properties for theme colors
- Follow the established color naming convention
- Maintain consistency with shadcn/ui theme

## State Management

### Zustand Stores
- Keep stores focused on specific domains
- Use persistent storage for auth-related state
- Provide typed selectors and actions

```typescript
// ✅ Good
type AuthState = {
  user: User | null;
  token: string | null;
  setToken: (token: string | null) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      setToken: (token) => {
        // Implementation
      },
      logout: () => set({ user: null, token: null }),
    }),
    { name: 'auth' }
  )
);
```

### TanStack Query
- Use descriptive query keys
- Implement proper error handling
- Leverage optimistic updates for mutations

```typescript
// ✅ Good
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      retry: 3,
    },
  },
});

// Query keys
export const userKeys = {
  all: ['users'] as const,
  detail: (id: string) => [...userKeys.all, id] as const,
  list: (filters: UserFilters) => [...userKeys.all, filters] as const,
};
```

## API & Data Fetching

### Axios Configuration
- Use the centralized API instance
- Handle authentication headers automatically
- Implement consistent error handling

```typescript
// utils/api.ts
export const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL || 'http://localhost:5000/api',
});

// Request interceptor for auth
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized
    }
    return Promise.reject(error);
  }
);
```

### Service Layer
- Keep API calls in dedicated service files
- Validate responses with Zod schemas
- Return typed data from services

```typescript
// features/user/services/user.service.ts
import { api } from '@/utils/api';
import { UserSchema, type User } from '../types/user';

export const userService = {
  async getUser(id: string): Promise<User> {
    const response = await api.get(`/users/${id}`);
    return UserSchema.parse(response.data);
  },

  async updateUser(id: string, data: UserUpdate): Promise<User> {
    const response = await api.patch(`/users/${id}`, data);
    return UserSchema.parse(response.data);
  },
};
```

## Testing Guidelines

### Testing Strategy
- Write unit tests for utilities and hooks
- Write integration tests for components
- Write E2E tests for critical user flows
- Aim for 80% code coverage

### Testing Libraries
- **Vitest** for unit testing
- **React Testing Library** for component testing
- **Playwright** for E2E testing

### Test Structure
```typescript
// __tests__/components/LoginForm.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import LoginForm from '@/features/auth/components/login-form';

describe('LoginForm', () => {
  it('renders login form correctly', () => {
    render(<LoginForm />);

    expect(screen.getByLabelText(/mobile number/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /continue/i })).toBeInTheDocument();
  });

  it('validates mobile number format', async () => {
    render(<LoginForm />);

    const input = screen.getByLabelText(/mobile number/i);
    fireEvent.change(input, { target: { value: 'invalid' } });
    fireEvent.blur(input);

    expect(await screen.findByText(/invalid mobile number/i)).toBeInTheDocument();
  });
});
```

## Git & Version Control

### Branch Naming
- `feature/feature-name` for new features
- `fix/bug-description` for bug fixes
- `refactor/component-name` for refactoring
- `docs/documentation-update` for documentation

### Commit Messages
- Use conventional commits format
- Keep messages concise but descriptive
- Reference issue numbers when applicable

```bash
# ✅ Good
git commit -m "feat: add OTP verification for login"
git commit -m "fix: resolve mobile number validation bug"
git commit -m "refactor: extract user profile logic to custom hook"

# ❌ Avoid
git commit -m "fixed stuff"
git commit -m "update login"
git commit -m "changes"
```

### Pull Requests
- Provide clear description of changes
- Include screenshots for UI changes
- Reference related issues
- Ensure CI checks pass
- Request review from appropriate team members

## Performance Guidelines

### React Performance
- Use `React.memo` for expensive components
- Implement proper dependency arrays in `useEffect`
- Use `useCallback` and `useMemo` for expensive operations
- Avoid unnecessary re-renders

```typescript
// ✅ Good
const UserList = React.memo(function UserList({ users }: { users: User[] }) {
  return (
    <div>
      {users.map(user => (
        <UserItem key={user.id} user={user} />
      ))}
    </div>
  );
});

// ❌ Avoid
function UserList({ users }) {
  return (
    <div>
      {users.map(user => (
        <UserItem key={user.id} user={user} />
      ))}
    </div>
  );
}
```

### Bundle Optimization
- Use dynamic imports for code splitting
- Implement lazy loading for routes
- Optimize images and assets
- Monitor bundle size regularly

```typescript
// ✅ Good
const Dashboard = lazy(() => import('@/features/dashboard/pages/dashboard'));

export function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/dashboard"
        element={
          <Suspense fallback={<DashboardSkeleton />}>
            <Dashboard />
          </Suspense>
        }
      />
    </Routes>
  );
}
```

## Security Guidelines

### Authentication
- Store tokens securely in localStorage/httpOnly cookies
- Implement token refresh mechanism
- Clear sensitive data on logout
- Validate JWT tokens properly

### Data Validation
- Always validate user input with Zod schemas
- Sanitize data before sending to API
- Implement proper error boundaries
- Avoid exposing sensitive information in logs

### API Security
- Use HTTPS in production
- Implement rate limiting
- Validate all API inputs
- Handle CORS properly

---

## Enforcement

### Linting & Formatting
- ESLint configuration is enforced via `eslint.config.js`
- Pre-commit hooks ensure code quality
- CI/CD pipeline validates all rules

### Code Reviews
- All changes require approval from at least one reviewer
- Reviewers check for adherence to these guidelines
- Automated tools catch common issues

### Tools & Scripts
```json
{
  "scripts": {
    "lint": "eslint .",
    "lint:fix": "eslint . --fix",
    "format": "prettier --write .",
    "type-check": "tsc --noEmit"
  }
}
```

## Contributing

1. Read and understand these rules before contributing
2. Follow the established patterns and conventions
3. Write tests for new features
4. Ensure all CI checks pass
5. Request code review from team members

For questions about these guidelines, please reach out to the development team.
