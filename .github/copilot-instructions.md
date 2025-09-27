# Copilot Instructions - EduFund Partner Portal

## Project Overview

This is a React Vite partner portal application for EduFund bank where partners can track, update, and manage mutual funds and education funds. The application focuses on financial data management with a professional banking interface.

## Tech Stack

- **Frontend Framework**: React 18+ with Vite
- **State Management**: Zustand for global state
- **Data Fetching**: TanStack Query (React Query) for server state
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui components
- **TypeScript**: Strict mode enabled

## Design System & Theme

### Color Palette

```css
:root {
  --ef-bg: #f9faff; /* Main background */
  --ef-primary: #142263; /* Primary brand color (dark blue) */
  --ef-secondary: #2f52eb; /* Secondary brand color (bright blue) */
  --ef-accent: #9faff6; /* Accent color (light blue) */
  --ef-light: #f9faff; /* Light background */
  --ef-card: #eaeefd; /* Card backgrounds */
  --ef-text: #353740; /* Primary text */
  --ef-muted: #9ea0a6; /* Muted/secondary text */
}
```

### Additional UI Colors (from design reference)

- `#E5E7EB` - Light gray borders/dividers
- `#05055D` - Deep blue for emphasis
- `#FFFFFF` - Pure white for cards/modals
- `#2F52EB` - Action buttons and links
- `#FCFDFF` - Very light background variant

## Architecture Guidelines

### File Structure

```
src/
├── components/
│   ├── ui/              # shadcn components
│   ├── common/          # Reusable components
├── features/            # Feature-based organization
│   ├── dashboard/
│   │   ├── pages/       # Dashboard views
│   │   ├── components/  # Dashboard-specific components
│   │   ├── hooks/       # Dashboard-specific hooks
│   │   └── services/    # Dashboard API services
│   ├── mutual-funds/
│   │   ├── pages/       # Mutual fund management pages
│   │   ├── components/  # Mutual fund components
│   │   ├── hooks/       # Mutual fund hooks
│   │   └── services/    # Mutual fund API services
│   └── education-loans/
│       ├── pages/       # Education loan tracking pages
│       ├── components/  # Education loan components
│       ├── hooks/       # Education loan hooks
│       └── services/    # Education loan API services
├── hooks/               # Custom React hooks
├── stores/              # Zustand stores
├── services/            # API services & TanStack Query
├── types/               # TypeScript type definitions
├── utils/               # Utility functions
└── styles/              # Global styles
```

### State Management with Zustand

#### Store Structure

```typescript
// Example store pattern
interface PartnerStore {
  // State
  currentPartner: Partner | null;
  funds: MutualFund[];
  loans: EducationLoan[];

  // Actions
  setCurrentPartner: (partner: Partner) => void;
  updateFund: (id: string, data: Partial<MutualFund>) => void;
  addLoan: (loan: EducationLoan) => void;
}

// Always use immer for complex state updates
import { immer } from 'zustand/middleware/immer';
```

#### Store Naming Convention

- Use descriptive names: `usePartnerStore`, `useFundsStore`, `useLoansStore`
- Keep stores focused on specific domains
- Use middleware for persistence when needed

### Data Fetching with TanStack Query

#### Query Key Patterns

```typescript
// Use consistent query key factories
export const queryKeys = {
  partners: ['partners'] as const,
  partner: (id: string) => ['partners', id] as const,
  mutualFunds: ['mutual-funds'] as const,
  mutualFund: (id: string) => ['mutual-funds', id] as const,
  educationLoans: (partnerId: string) => ['education-loans', partnerId] as const,
};
```

#### Query Patterns

- Use custom hooks for each query: `usePartnerData`, `useMutualFunds`
- Implement proper error handling and loading states
- Use optimistic updates for better UX
- Cache related data efficiently

## Component Guidelines

### Naming Conventions

- Components: PascalCase (`PartnerDashboard`, `FundCard`)
- Files: kebab-case (`partner-dashboard.tsx`, `fund-card.tsx`)
- Props interfaces: `ComponentNameProps`

### Component Structure

```typescript
interface ComponentProps {
  // Props definition
}

export function ComponentName({ prop }: ComponentProps) {
  // Hooks
  // Local state
  // Effects
  // Handlers
  // Render
}
```

### Responsive Design

- Mobile-first approach using Tailwind breakpoints
- Key breakpoints: `sm:` (640px), `md:` (768px), `lg:` (1024px), `xl:` (1280px)
- Ensure all financial data tables are scrollable on mobile
- Use responsive grid layouts: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`

## UI/UX Guidelines

### Layout Patterns

- **Sidebar Navigation**: Collapsible on mobile, persistent on desktop
- **Card-based Design**: Use shadcn Card components with consistent spacing
- **Data Tables**: Implement sorting, filtering, and pagination
- **Forms**: Use controlled inputs with validation

### Interactive Elements

- **Buttons**: Use consistent button variants (primary, secondary, outline)
- **Loading States**: Skeleton components for data fetching
- **Error States**: Friendly error messages with retry options
- **Success States**: Toast notifications for actions

### Typography Scale

- **Headings**: Use semantic heading levels (h1-h6)
- **Body Text**: Consistent text sizes (text-sm, text-base, text-lg)
- **Financial Data**: Monospace font for numbers when appropriate

## Banking/Financial Specific Guidelines

### Data Display

- **Currency**: Always format with proper locale (₹ for INR)
- **Percentages**: Show with 2 decimal places for returns/interest
- **Dates**: Use consistent date formatting (DD/MM/YYYY for Indian context)
- **Large Numbers**: Use Indian numbering system (Lakhs, Crores)

### Security & Data Handling

- Never store sensitive data in localStorage
- Implement proper input validation for financial amounts
- Use proper decimal handling for currency calculations
- Sanitize all user inputs

### Accessibility

- WCAG 2.1 AA compliance
- Proper ARIA labels for financial data
- Keyboard navigation support
- Screen reader friendly tables and charts

## Code Style & Best Practices

### TypeScript

- Use strict mode
- Define proper interfaces for API responses
- Use union types for status fields
- Implement proper error types

### React Patterns

- Use functional components with hooks
- Implement proper error boundaries
- Use React.memo for expensive components
- Implement proper cleanup in useEffect

### Performance

- Lazy load route components
- Implement virtual scrolling for large data sets
- Optimize re-renders with proper dependency arrays
- Use React.useMemo for expensive calculations

## API Integration

### Request/Response Patterns

```typescript
// Consistent API response structure
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  errors?: Record<string, string[]>;
}
```

### Error Handling

- Implement global error boundary
- Show user-friendly error messages
- Log errors appropriately
- Provide fallback UI states

## Testing Guidelines

- Unit tests for utility functions
- Component tests with React Testing Library
- Integration tests for critical user flows
- Mock external API calls in tests

## Common Patterns to Follow

### Loading States

```tsx
{
  isLoading ? (
    <CardSkeleton />
  ) : error ? (
    <ErrorMessage onRetry={refetch} />
  ) : (
    <DataComponent data={data} />
  );
}
```

### Form Handling

```tsx
// Use react-hook-form with zod validation
const form = useForm<FormSchema>({
  resolver: zodResolver(schema),
  defaultValues,
});
```

### Modal/Dialog Patterns

```tsx
// Use shadcn Dialog components
<Dialog open={isOpen} onOpenChange={setIsOpen}>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Title</DialogTitle>
    </DialogHeader>
    {/* Content */}
  </DialogContent>
</Dialog>
```

## Deployment Considerations

- Environment-specific configurations
- Build optimization for production
- Proper asset optimization
- CDN integration for static assets

## Documentation

- JSDoc comments for complex functions
- README files for major features
- API integration documentation
- Component usage examples

---

_This document should be updated as the project evolves. Always refer to the latest version for current guidelines._
