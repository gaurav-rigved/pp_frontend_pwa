# Admin Login Credentials

All admin accounts use the password: **Pass@123**

## Available Admin Accounts

### Super Administrator

- **Email:** superadmin@edufund.com
- **Role:** Super Administrator
- **Access:** Full system access

### Sales Administrators

- **Email:** salesadmin.mfloans@edufund.com
- **Role:** Sales Administrator - MF & Loans
- **Access:** Sales management for both MF and Loans

- **Email:** salesadmin.mf@edufund.com
- **Role:** Sales Administrator - MF
- **Access:** Sales management for Mutual Funds

- **Email:** salesadmin.loans@edufund.com
- **Role:** Sales Administrator - Loans
- **Access:** Sales management for Loans

### Relationship Managers

- **Email:** rajesh.kumar@edufund.com
- **Role:** Relationship Manager - MF & Loans

- **Email:** priya.sharma@edufund.com
- **Role:** Relationship Manager - MF

- **Email:** amit.singh@edufund.com
- **Role:** Relationship Manager - Loans

- **Email:** rahul.verma@edufund.com
- **Role:** Relationship Manager - MF & Loans

### Compliance Team

- **Email:** suresh.mehta@edufund.com
- **Role:** Compliance Officer

- **Email:** rajat.kumar@edufund.com
- **Role:** Compliance Associate

- **Email:** akash.gupta@edufund.com
- **Role:** Compliance Analyst

### Finance Team

- **Email:** kavita.jain@edufund.com
- **Role:** Finance Manager

- **Email:** nisha.patel@edufund.com
- **Role:** Finance Executive

- **Email:** priyanka.sharma@edufund.com
- **Role:** Finance Analyst

### MF Operations Team

- **Email:** arjun.nair@edufund.com
- **Role:** MF Operations Manager

- **Email:** gaurav.singh@edufund.com
- **Role:** MF Operations Executive

- **Email:** ritesh.modi@edufund.com
- **Role:** Senior MF Operations Executive

### Marketing Team

- **Email:** pooja.bansal@edufund.com
- **Role:** Marketing Manager

- **Email:** suman.rao@edufund.com
- **Role:** Marketing Executive

---

## API Configuration

**Base URL:** https://dev.api.edufundpartner.in/app

**Login Endpoint:** /auth/login

**Method:** POST

**Request Body:**

```json
{
  "email": "superadmin@edufund.com",
  "password": "Pass@123"
}
```

**Response:**

```json
{
  "success": true,
  "message": "Admin login successful",
  "data": {
    "user": {
      "userId": "...",
      "email": "superadmin@edufund.com",
      "firstName": "Super",
      "lastName": "Admin",
      "fullName": "Super Admin",
      "userType": "admin",
      "lastLogin": "..."
    },
    "accessToken": "eyJhbGci...",
    "refreshToken": "eyJhbGci...",
    "expiresIn": "15m",
    "loginMethod": "password"
  }
}
```

## Features Implemented

✅ Real API integration with https://dev.api.edufundpartner.in/app
✅ JWT token authentication (real JWT tokens, not mock)
✅ Automatic role-based redirect to /admin/loans/dashboard
✅ Token storage in Zustand store with localStorage persistence
✅ Refresh token stored separately for token refresh flow
✅ Proper error handling with user-friendly messages
✅ Support for all admin role types

## Admin Routes

After successful login, admins will be redirected to:

- `/admin/loans/dashboard` - Main admin dashboard
- `/admin/loans/applicants` - Loan applicants listing
- `/admin/loans/applicants/:id` - Individual applicant details

## Testing

1. Navigate to `/admin/login`
2. Enter any of the admin credentials above
3. Password: **Pass@123** (for all accounts)
4. Click "Sign In"
5. You should be redirected to `/admin/loans/dashboard`

## Notes

- Access tokens expire in 15 minutes
- Refresh tokens are stored for automatic token refresh
- The system now properly distinguishes between partner and admin users
- Admin users cannot access partner routes and vice versa

S
