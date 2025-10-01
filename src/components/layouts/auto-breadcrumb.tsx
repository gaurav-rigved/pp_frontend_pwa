import { useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home as HomeIcon, ChevronRight } from 'lucide-react';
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

  // Handle any other dynamic routes with IDs
  if (path.match(/\/[^/]+\/[^/]+\/[^/]+$/)) {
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

    // Always include root as first item
    paths.push({ href: '/', label: LABELS['/'] || 'Home' });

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

  return (
    <nav className='bg-white border-b border-gray-200 py-3'>
      <div className='mx-auto max-w-screen-2xl px-4 sm:px-6'>
        <Breadcrumb>
          <BreadcrumbList>
            {crumbs.map((c, idx) => {
              const isLast = idx === lastIndex;
              return (
                <>
                  <BreadcrumbItem key={c.href}>
                    {idx === 0 ? (
                      <BreadcrumbLink asChild>
                        <Link to={c.href} className='flex items-center gap-1'>
                          <HomeIcon className='h-4 w-4' />
                          {c.label}
                        </Link>
                      </BreadcrumbLink>
                    ) : isLast ? (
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
