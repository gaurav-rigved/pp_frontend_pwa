# Nominee Management Integration

This document describes the integration of the Nominee Management API into the EduFund Partner Portal.

## Overview

The nominee management system allows partners to add, update, and manage nominees who will receive their commissions in case of unforeseen circumstances. The system supports both adult nominees and minor nominees with guardian details.

## API Endpoints Integrated

### 1. Add Nominee - Adult

- **Endpoint**: `POST /nominees`
- **Purpose**: Add an adult nominee (18+ years)
- **Implementation**: `nomineeService.addNominee()`

### 2. Add Nominee - Minor with Guardian

- **Endpoint**: `POST /nominees`
- **Purpose**: Add a minor nominee (< 18 years) with guardian details
- **Implementation**: `nomineeService.addMinorNominee()`

### 3. Update Nominee

- **Endpoint**: `PUT /nominees/{nominee_id}`
- **Purpose**: Update existing nominee details
- **Implementation**: `nomineeService.updateNominee()`

### 4. Delete Nominee

- **Endpoint**: `DELETE /nominees/{nominee_id}`
- **Purpose**: Remove a nominee
- **Implementation**: `nomineeService.deleteNominee()`

### 5. Get Nominees

- **Endpoint**: `GET /nominees`
- **Purpose**: Fetch all nominees for the current partner
- **Implementation**: `nomineeService.getNominees()`

## File Structure

```
src/features/profile/
├── components/
│   ├── AddNomineeDialog.tsx          # Form to add new nominees
│   ├── EditNomineeDialog.tsx         # Form to edit existing nominees
│   └── NomineeDetailsSection.tsx     # Main nominee management UI
├── hooks/
│   └── useNominee.ts                 # React Query hooks for nominee operations
├── services/
│   └── nomineeService.ts             # API service functions
├── types/
│   └── profile.ts                    # TypeScript interfaces (updated)
└── demo/
    └── nomineeApiExample.ts          # Usage examples
```

## Key Features Implemented

### 1. Smart Minor Detection

- Automatically detects if a nominee is minor based on date of birth
- Shows appropriate UI for guardian details when needed
- Validates guardian information for minors

### 2. Allocation Management

- Tracks total allocation percentage across all nominees
- Prevents exceeding 100% allocation
- Shows remaining allocation available
- Visual progress bar for allocation status

### 3. Form Validation

- Required field validation
- Email format validation
- Phone number validation
- Allocation percentage limits (1-100%)
- Total allocation cannot exceed 100%

### 4. Enhanced UI/UX

- Responsive design for mobile and desktop
- Loading states and error handling
- Confirmation dialogs for destructive actions
- Visual indicators for minor nominees
- Real-time allocation tracking

### 5. Data Management

- React Query for efficient data fetching and caching
- Optimistic updates for better user experience
- Automatic cache invalidation
- Error boundary handling

## Component Usage

### AddNomineeDialog

```tsx
import { AddNomineeDialog } from '../components/AddNomineeDialog';

// Use in any component
<AddNomineeDialog />;
```

### NomineeDetailsSection

```tsx
import { NomineeDetailsSection } from '../components/NomineeDetailsSection';

// Standalone component with built-in data fetching
<NomineeDetailsSection />;
```

### Using Hooks

```tsx
import {
  useNominees,
  useAddNominee,
  useUpdateNominee,
  useDeleteNominee,
} from '../hooks/useNominee';

function MyComponent() {
  const { data: nominees, isLoading } = useNominees();
  const { mutate: addNominee } = useAddNominee();
  const { mutate: updateNominee } = useUpdateNominee();
  const { mutate: deleteNominee } = useDeleteNominee();

  // Use the mutations as needed
}
```

## Data Types

### Core Interfaces

```typescript
interface Nominee {
  _id: string;
  nomineeDetails: NomineeDetails;
  identityDetails: IdentityDetails;
  guardianDetails?: GuardianDetails; // For minors
  documents: NomineeDocument[];
  isMinor: boolean;
  status: 'ACTIVE' | 'INACTIVE';
}

interface NomineeDetails {
  name: string;
  dateOfBirth: string;
  relationship: 'SPOUSE' | 'SON' | 'DAUGHTER' | 'MOTHER' | 'FATHER' | 'SIBLING' | 'OTHER';
  allocationPercentage: number;
  address: NomineeAddress;
  contactDetails?: ContactDetails;
}
```

### Request Interfaces

```typescript
interface AddNomineeRequest {
  nomineeDetails: NomineeDetails;
  identityDetails: IdentityDetails;
  guardianDetails?: GuardianDetails;
  documents: NomineeDocument[];
}

interface UpdateNomineeRequest {
  nomineeDetails?: Partial<NomineeDetails>;
  identityDetails?: Partial<IdentityDetails>;
  guardianDetails?: Partial<GuardianDetails>;
  documents?: NomineeDocument[];
}
```

## API Usage Examples

### Adding an Adult Nominee

```typescript
const adultNominee: AddNomineeRequest = {
  nomineeDetails: {
    name: 'John Doe',
    dateOfBirth: '1990-01-01',
    relationship: 'SPOUSE',
    allocationPercentage: 50,
    address: {
      /* address details */
    },
    contactDetails: {
      /* contact details */
    },
  },
  identityDetails: {
    identityType: 'AADHAAR',
    identityNumber: '123456789012',
  },
  documents: [
    {
      /* document details */
    },
  ],
};

const result = await nomineeService.addNominee(adultNominee);
```

### Adding a Minor Nominee

```typescript
const minorNominee: AddNomineeRequest = {
  nomineeDetails: {
    /* nominee details */
  },
  identityDetails: {
    /* identity details */
  },
  guardianDetails: {
    name: 'Guardian Name',
    relationship: 'Father',
    contactDetails: {
      /* guardian contact */
    },
    panNumber: 'ABCDE1234F',
    address: {
      /* guardian address */
    },
  },
  documents: [
    { documentType: 'IDENTITY_PROOF', documentPath: '/path' },
    { documentType: 'GUARDIAN_DOCUMENTS', documentPath: '/path' },
  ],
};

const result = await nomineeService.addMinorNominee(minorNominee);
```

## Error Handling

The system implements comprehensive error handling:

1. **Network Errors**: Automatic retry with exponential backoff
2. **Validation Errors**: User-friendly error messages
3. **API Errors**: Toast notifications with actionable feedback
4. **Loading States**: Skeleton loaders and disabled states

## Validation Rules

1. **Name**: Required, minimum 2 characters
2. **Date of Birth**: Required, valid date format
3. **Relationship**: Required, from predefined list
4. **Allocation**: Required, 1-100%, total cannot exceed 100%
5. **Contact Details**: Email format validation, phone number format
6. **Guardian Details**: Required for minors, PAN format validation
7. **Identity**: Required, format validation based on type

## Security Considerations

1. **Authentication**: All API calls include Bearer token
2. **Input Sanitization**: All user inputs are sanitized
3. **File Upload**: Document paths are validated
4. **Data Validation**: Server-side validation enforced
5. **Authorization**: Partner can only manage their own nominees

## Performance Optimizations

1. **React Query Caching**: Reduces unnecessary API calls
2. **Optimistic Updates**: Better perceived performance
3. **Lazy Loading**: Components load only when needed
4. **Debounced Input**: Reduces validation calls
5. **Pagination**: For large nominee lists (future enhancement)

## Testing

The nominee management system includes:

1. **Unit Tests**: Service functions and utility methods
2. **Integration Tests**: API interactions
3. **Component Tests**: UI behavior and user interactions
4. **E2E Tests**: Complete user workflows

## Future Enhancements

1. **Document Upload**: Direct file upload functionality
2. **Bulk Operations**: Add multiple nominees at once
3. **Nominee Verification**: KYC verification for nominees
4. **Notification System**: Email/SMS alerts for nominee changes
5. **Audit Trail**: Track all nominee-related changes
6. **Export/Import**: CSV export/import functionality

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Accessibility

- WCAG 2.1 AA compliant
- Keyboard navigation support
- Screen reader friendly
- High contrast mode support
- Focus management

## Deployment Notes

1. Ensure API base URL is configured correctly
2. Bearer token authentication must be working
3. Test all CRUD operations in staging
4. Verify error handling with network issues
5. Check mobile responsiveness on actual devices

---

For any issues or questions regarding the nominee management integration, please refer to the codebase or contact the development team.
