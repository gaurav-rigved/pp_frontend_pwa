import { useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';

// Friendly labels for known routes. Add more as needed.
const LABELS: Record<string, string> = {
  '/': 'Home',
  '/profile': 'Profile',

  // Mutual Fund routes
  '/mutual-fund': 'Mutual Funds',
  '/mutual-fund/clients': 'Clients',
  '/mutual-fund/proposal': 'Proposal',
  '/mutual-fund/transactions': 'Transactions',
  '/mutual-fund/earnings': 'Earnings',
  '/mutual-fund/payout': 'Payout',

  // Education Loan routes
  '/edu-loan': 'Education Loan',
  '/edu-loan/leads': 'Leads',
  '/edu-loan/leads/new': 'Add Lead',
  '/edu-loan/earnings': 'Earnings',
  '/edu-loan/payout': 'Payout',

  // Auth routes
  '/login': 'Login',
  '/signup': 'Sign Up',

  // Admin routes
  '/admin': 'Home',
  '/admin/loans': 'Loans',
  '/admin/loans/dashboard': 'Dashboard',
  '/admin/loans/applicants': 'Loan Applicants',
  '/admin/loans/lenders': 'Lenders',
  '/admin/loans/payouts': 'Payouts',
  '/admin/mutual-funds': 'Mutual Funds',
  '/admin/mutual-funds/dashboard': 'Dashboard',
  '/admin/mutual-funds/clients': 'Clients',
  '/admin/mutual-funds/proposals': 'Proposals',
  '/admin/mutual-funds/transactions': 'Transactions',
  '/admin/mutual-funds/earnings': 'Earnings',
  '/admin/mutual-funds/payouts': 'Payouts',
  '/admin/partners': 'Partners',

  // Common terms
  '/dashboard': 'Dashboard',
  '/settings': 'Settings',
  '/help': 'Help',
  '/clients': 'Clients',
  '/proposal': 'Proposal',
  '/transactions': 'Transactions',
  '/earnings': 'Earnings',
  '/payout': 'Payout',
  '/leads': 'Leads',
};

// Special handling for dynamic routes
function getDynamicLabel(path: string): string | null {
  // Handle client detail route: /mutual-fund/clients/:clientId
  if (path.match(/^\/mutual-fund\/clients\/[^/]+$/)) {
    return 'Client Details';
  }

  // Handle lead detail route: /edu-loan/leads/:leadId (if exists)
  if (path.match(/^\/edu-loan\/leads\/[^/]+$/)) {
    return 'Lead Details';
  }

  // Handle admin loan applicant detail route: /admin/loans/applicants/:id
  if (path.match(/^\/admin\/loans\/applicants\/[^/]+$/)) {
    return 'Applicant Details';
  }

  // Handle any other dynamic routes with IDs - but exclude admin routes
  if (path.match(/\/[^/]+\/[^/]+\/[^/]+$/) && !path.startsWith('/admin')) {
    const segments = path.split('/');
    const parent = segments[segments.length - 2];
    return `${toTitleCase(parent)} Details`;
  }

  return null;
}

function toTitleCase(slug: string) {
  return slug.replace(/[-_]/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
}

export default function AutoBreadcrumb() {
  const location = useLocation();

  const crumbs = useMemo(() => {
    const { pathname } = location;
    const segments = pathname.split('/').filter(Boolean);

    const paths: { href: string; label: string }[] = [];
    let acc = '';

    // Special handling for mutual funds routes
    if (pathname.startsWith('/mutual-fund')) {
      // For inactive route, show: Mutual Funds > Dashboard
      if (pathname === '/mutual-fund/inactive') {
        paths.push({ href: '/mutual-fund', label: 'Mutual Funds' });
        paths.push({ href: '/mutual-fund/inactive', label: 'Dashboard' });
        return paths;
      }

      // For learn route, show: Mutual Funds > Dashboard (same as main dashboard)
      if (pathname === '/mutual-fund/learn') {
        paths.push({ href: '/mutual-fund', label: 'Mutual Funds' });
        paths.push({ href: '/mutual-fund/learn', label: 'Dashboard' });
        return paths;
      }

      // For all other mutual fund routes, show: Mutual Funds > [current page]
      paths.push({ href: '/mutual-fund', label: 'Mutual Funds' });

      // If it's the main mutual fund route, show as Dashboard
      if (pathname === '/mutual-fund') {
        paths.push({ href: '/mutual-fund', label: 'Dashboard' });
        return paths;
      }

      // For other mutual fund subroutes, add them normally
      const mutualFundSegments = segments.slice(1); // Skip 'mutual-fund'
      let mutualFundAcc = '/mutual-fund';

      mutualFundSegments.forEach(seg => {
        mutualFundAcc += `/${seg}`;
        const dynamicLabel = getDynamicLabel(mutualFundAcc);
        const label = dynamicLabel || LABELS[mutualFundAcc] || toTitleCase(seg);
        paths.push({ href: mutualFundAcc, label });
      });

      return paths;
    }

    // Special handling for education loan routes
    if (pathname.startsWith('/edu-loan')) {
      // For inactive route, show: Education Loan > Dashboard
      if (pathname === '/edu-loan/inactive') {
        paths.push({ href: '/edu-loan', label: 'Education Loan' });
        paths.push({ href: '/edu-loan/inactive', label: 'Dashboard' });
        return paths;
      }

      // For learn route, show: Education Loan > Dashboard (same as main dashboard)
      if (pathname === '/edu-loan/learn') {
        paths.push({ href: '/edu-loan', label: 'Education Loan' });
        paths.push({ href: '/edu-loan/learn', label: 'Dashboard' });
        return paths;
      }

      // For all other education loan routes, show: Education Loan > [current page]
      paths.push({ href: '/edu-loan', label: 'Education Loan' });

      // If it's the main education loan route, show as Dashboard
      if (pathname === '/edu-loan') {
        paths.push({ href: '/edu-loan', label: 'Dashboard' });
        return paths;
      }

      // For other education loan subroutes, add them normally
      const eduLoanSegments = segments.slice(1); // Skip 'edu-loan'
      let eduLoanAcc = '/edu-loan';

      eduLoanSegments.forEach(seg => {
        eduLoanAcc += `/${seg}`;
        const dynamicLabel = getDynamicLabel(eduLoanAcc);
        const label = dynamicLabel || LABELS[eduLoanAcc] || toTitleCase(seg);
        paths.push({ href: eduLoanAcc, label });
      });

      return paths;
    }

    // Special handling for admin routes
    if (pathname.startsWith('/admin')) {
      // If it's the main admin route, show as Home only
      if (pathname === '/admin') {
        paths.push({ href: '/admin', label: 'Home' });
        return paths;
      }

      // Handle admin subroutes - skip "admin" from breadcrumb
      const adminSegments = segments.slice(1); // Skip 'admin'
      let adminAcc = '/admin';

      adminSegments.forEach(seg => {
        adminAcc += `/${seg}`;

        // First check for exact match in LABELS
        if (LABELS[adminAcc]) {
          paths.push({ href: adminAcc, label: LABELS[adminAcc] });
        } else {
          // Check for dynamic routes
          const dynamicLabel = getDynamicLabel(adminAcc);
          if (dynamicLabel) {
            paths.push({ href: adminAcc, label: dynamicLabel });
          } else {
            // Fallback to title case conversion
            const label = toTitleCase(seg);
            paths.push({ href: adminAcc, label });
          }
        }
      });

      return paths;
    }

    // Default behavior for all other routes - never include Home
    // If we're at root, don't show any breadcrumbs
    if (pathname === '/') {
      return paths;
    }

    segments.forEach(seg => {
      acc += `/${seg}`;
      const dynamicLabel = getDynamicLabel(acc);
      const label = dynamicLabel || LABELS[acc] || toTitleCase(seg);
      paths.push({ href: acc, label });
    });

    return paths;
  }, [location]);

  // Last item is current page
  const lastIndex = crumbs.length - 1;

  // Don't render breadcrumb if there are no crumbs (e.g., on home page)
  if (crumbs.length === 0) {
    return null;
  }

  return (
    <nav className='bg-white border-b border-gray-200 py-3'>
      <div className='mx-auto max-w-screen-2xl pl-6 pr-4 sm:pr-6'>
        <Breadcrumb>
          <BreadcrumbList>
            {crumbs.map((c, idx) => {
              const isLast = idx === lastIndex;

              return (
                <>
                  <BreadcrumbItem key={c.href}>
                    {isLast ? (
                      <BreadcrumbPage>{c.label}</BreadcrumbPage>
                    ) : (
                      <BreadcrumbLink asChild>
                        <Link to={c.href}>{c.label}</Link>
                      </BreadcrumbLink>
                    )}
                  </BreadcrumbItem>
                  {idx < lastIndex && (
                    <BreadcrumbSeparator key={`sep-${idx}`}>
                      <ChevronRight className='h-4 w-4' />
                    </BreadcrumbSeparator>
                  )}
                </>
              );
            })}
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    </nav>
  );
}
