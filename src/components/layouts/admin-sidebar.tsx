import {
  Sidebar as UISidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  SidebarProvider,
  SidebarRail,
  useSidebar,
} from '@/components/ui/sidebar';
import { Home, FileText, BarChart3, Users, ChevronDown } from 'lucide-react';
import * as React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import AutoBreadcrumb from '@/components/layouts/auto-breadcrumb';

type AdminAppSidebarProps = {
  children?: React.ReactNode;
};

type AdminNavItem = {
  title: string;
  url: string;
  icon: React.ComponentType<{ className?: string }>;
  items?: Array<{
    title: string;
    url: string;
  }>;
};

const adminNavItems: AdminNavItem[] = [
  {
    title: 'Home',
    url: '/admin',
    icon: Home,
  },
  {
    title: 'Loans',
    url: '#',
    icon: FileText,
    items: [
      {
        title: 'Dashboard',
        url: '/admin/loans/dashboard',
      },
      {
        title: 'Loan applicants',
        url: '/admin/loans/applicants',
      },
      {
        title: 'Lenders',
        url: '/admin/loans/lenders',
      },
      {
        title: 'Payouts',
        url: '/admin/loans/payouts',
      },
    ],
  },
  {
    title: 'Mutual funds',
    url: '#',
    icon: BarChart3,
    items: [
      {
        title: 'Dashboard',
        url: '/admin/mutual-funds/dashboard',
      },
      {
        title: 'Clients',
        url: '/admin/mutual-funds/clients',
      },
    ],
  },
  {
    title: 'Partners',
    url: '#',
    icon: Users,
    items: [
      {
        title: 'All Partners',
        url: '/admin/partners',
      },
      {
        title: 'Performance',
        url: '/admin/partners/performance',
      },
    ],
  },
];

// Component that uses the useSidebar hook
function AdminSidebarMenuContent() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isMobile, setOpenMobile } = useSidebar();

  // Track previous pathname to detect actual navigation
  const prevPathnameRef = React.useRef(location.pathname);

  // Initialize dropdown states - Loans should be open by default to match design
  const [loansOpen, setLoansOpen] = React.useState(() => {
    const saved = localStorage.getItem('admin-sidebar-loans-open');
    return saved ? JSON.parse(saved) : true; // Default to open
  });

  const [mutualFundsOpen, setMutualFundsOpen] = React.useState(() => {
    const saved = localStorage.getItem('admin-sidebar-mutual-funds-open');
    return saved ? JSON.parse(saved) : false;
  });

  const [partnersOpen, setPartnersOpen] = React.useState(() => {
    const saved = localStorage.getItem('admin-sidebar-partners-open');
    return saved ? JSON.parse(saved) : false;
  });

  // Save dropdown states to localStorage
  React.useEffect(() => {
    localStorage.setItem('admin-sidebar-loans-open', JSON.stringify(loansOpen));
    localStorage.setItem('admin-sidebar-mutual-funds-open', JSON.stringify(mutualFundsOpen));
    localStorage.setItem('admin-sidebar-partners-open', JSON.stringify(partnersOpen));
  }, [loansOpen, mutualFundsOpen, partnersOpen]);

  // Close mobile sidebar when navigating
  React.useEffect(() => {
    if (prevPathnameRef.current !== location.pathname) {
      if (isMobile) {
        setOpenMobile(false);
      }
      prevPathnameRef.current = location.pathname;
    }
  }, [location.pathname, isMobile, setOpenMobile]);

  const getDropdownState = (title: string) => {
    switch (title) {
      case 'Loans':
        return { open: loansOpen, setOpen: setLoansOpen };
      case 'Mutual funds':
        return { open: mutualFundsOpen, setOpen: setMutualFundsOpen };
      case 'Partners':
        return { open: partnersOpen, setOpen: setPartnersOpen };
      default:
        return { open: false, setOpen: () => {} };
    }
  };

  return (
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupContent>
          <SidebarMenu>
            {adminNavItems.map(item => {
              const Icon = item.icon;
              const isActive = location.pathname === item.url;
              const dropdownState = getDropdownState(item.title);

              if (item.items) {
                // Dropdown menu item
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      onClick={() => dropdownState.setOpen(!dropdownState.open)}
                      className={cn(
                        'w-full justify-between hover:bg-gray-50',
                        isActive && 'bg-sidebar-accent text-sidebar-accent-foreground'
                      )}
                    >
                      <div className='flex items-center gap-3'>
                        <Icon className='size-4 text-[#9ea0a6]' />
                        <span className='font-medium text-[#7c7e84] text-sm'>{item.title}</span>
                      </div>
                      <ChevronDown
                        className={cn(
                          'size-4 text-[#9ea0a6] transition-transform duration-200',
                          dropdownState.open && 'rotate-180'
                        )}
                      />
                    </SidebarMenuButton>
                    {dropdownState.open && (
                      <SidebarMenuSub>
                        {item.items.map(subItem => {
                          const isSubActive = location.pathname === subItem.url;
                          return (
                            <SidebarMenuSubItem key={subItem.title}>
                              <SidebarMenuSubButton
                                onClick={() => navigate(subItem.url)}
                                className={cn(
                                  'ml-6 pl-6',
                                  isSubActive &&
                                    'bg-[#eaeefd] border-l-[5px] border-l-[#2f52eb] text-[#2f52eb] font-semibold'
                                )}
                              >
                                <span className='text-sm'>{subItem.title}</span>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          );
                        })}
                      </SidebarMenuSub>
                    )}
                  </SidebarMenuItem>
                );
              }

              // Regular menu item
              return (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    onClick={() => navigate(item.url)}
                    className={cn(
                      'hover:bg-gray-50',
                      isActive && 'bg-sidebar-accent text-sidebar-accent-foreground'
                    )}
                  >
                    <Icon className='size-4 text-[#9ea0a6]' />
                    <span className='font-medium text-[#7c7e84] text-sm'>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>
  );
}

export function AdminAppSidebar({ children }: AdminAppSidebarProps) {
  return (
    <SidebarProvider>
      <UISidebar collapsible='icon' className='border-r border-gray-200'>
        <div className='bg-white pt-[85px] pb-[10px]'>
          <AdminSidebarMenuContent />
        </div>
        <SidebarFooter>
          <div className='p-3 text-xs text-[#9ea0a6] font-medium'>Admin Portal v1.0</div>
        </SidebarFooter>
        <SidebarRail />
      </UISidebar>
      <SidebarInset>
        {/* Admin Header */}
        <div className='bg-blue-600 text-white px-6 py-4 flex items-center justify-between'>
          <img src="/logo.png" alt="EduFund Logo" className="h-8" />
          <div className='flex items-center gap-3'>
            <div className='text-sm'>
              <div className='font-medium'>Admin</div>
              <div className='text-blue-200 text-xs'>System Administrator</div>
            </div>
          </div>
        </div>
        
        <div className='flex flex-1 flex-col gap-4 p-6 pt-6 bg-gray-50 min-h-screen'>
          <AutoBreadcrumb />
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
