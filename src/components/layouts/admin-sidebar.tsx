import {
  Sidebar as UISidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarInset,
  SidebarMenu,
  SidebarProvider,
  SidebarRail,
  useSidebar,
} from '@/components/ui/sidebar';
import { FileText, LogOut, ChevronDown } from 'lucide-react';
import { HomeIcon, MutualFundsIcon, PartnersIcon } from '@/components/ui/icons';
import * as React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import AutoBreadcrumb from '@/components/layouts/auto-breadcrumb';
import { useAuthStore } from '@/store/useAuthStore';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { useState, useEffect } from 'react';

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
    icon: HomeIcon,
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
        title: 'Loan Applicants',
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
    title: 'Mutual Funds',
    url: '#',
    icon: MutualFundsIcon,
    items: [
      {
        title: 'Dashboard',
        url: '/admin/mutual-funds/dashboard',
      },
      {
        title: 'Clients',
        url: '/admin/mutual-funds/clients',
      },
      {
        title: 'Proposals',
        url: '/admin/mutual-funds/proposals',
      },
      {
        title: 'Transactions',
        url: '/admin/mutual-funds/transactions',
      },
      {
        title: 'Earnings',
        url: '/admin/mutual-funds/earnings',
      },
      {
        title: 'Payouts',
        url: '/admin/mutual-funds/payouts',
      },
    ],
  },
  {
    title: 'Partners',
    url: '#',
    icon: PartnersIcon,
    items: [
      {
        title: 'Partners',
        url: '/admin/partners',
      },
    ],
  },
];

// Admin Header Component
function AdminHeader() {
  const { user } = useAuthStore();
  const [initials, setInitials] = useState('AG');

  useEffect(() => {
    if (user?.name) {
      const nameInitials = user.name
        .split(' ')
        .map(name => name.charAt(0))
        .join('')
        .toUpperCase()
        .substring(0, 2);
      setInitials(nameInitials);
    }
  }, [user]);

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('user_role');
    window.location.href = '/admin-login';
  };

  return (
    <div className='bg-[#142263] box-border content-stretch flex items-center justify-between px-[28px] relative w-full h-[75px]'>
      <div className='h-[23px] relative shrink-0 w-[120px]'>
        <img alt='EduFund Logo' className='block max-w-none size-full' src='/logo.svg' />
      </div>

      {/* User Profile Section with Dropdown */}
      <DropdownMenu.Root>
        <DropdownMenu.Trigger asChild>
          <button className='grid-cols-[max-content] grid-rows-[max-content] inline-grid justify-items-start leading-[0] relative shrink-0 cursor-pointer'>
            <div className='col-[1] row-[1]'>
              <div className='flex flex-col gap-[10px] items-start relative'>
                <div className='content-stretch flex gap-[10px] items-center relative shrink-0 w-full'>
                  <div className='bg-[#9faff6] rounded-[100px] shrink-0 size-[32px]'></div>
                  <div className='content-stretch flex flex-col gap-[4px] items-start relative shrink-0'>
                    <p className='font-[Manrope,sans-serif] font-semibold leading-[14px] relative shrink-0 text-[#eaeefd] text-[14px]'>
                      {user?.name || 'Yash Gupta'}
                    </p>
                    <p className='font-[Manrope,sans-serif] font-normal leading-[12px] relative shrink-0 text-[#9faff6] text-[12px]'>
                      Admin
                    </p>
                  </div>
                </div>
              </div>
              <div className='ml-[128px] mt-0 relative size-[20px]'>
                <img
                  alt='Dropdown Arrow'
                  className='block max-w-none size-full'
                  src='/dropdown-arrow.svg'
                />
              </div>
            </div>
            <p className='col-[1] font-[Manrope,sans-serif] font-semibold leading-[14px] ml-[7px] mt-[10px] relative row-[1] text-[#eaeefd] text-[16px]'>
              {initials}
            </p>
          </button>
        </DropdownMenu.Trigger>

        <DropdownMenu.Portal>
          <DropdownMenu.Content
            sideOffset={8}
            className='z-50 min-w-48 rounded-md border border-white/10 bg-white p-1 text-slate-800 shadow-lg data-[state=open]:animate-in data-[side=bottom]:slide-in-from-top-1'
          >
            <DropdownMenu.Item
              className='flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm text-red-600 outline-hidden hover:bg-red-50'
              onClick={handleLogout}
            >
              <LogOut className='size-4' />
              <span>Logout</span>
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>
    </div>
  );
}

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
      case 'Mutual Funds':
        return { open: mutualFundsOpen, setOpen: setMutualFundsOpen };
      case 'Partners':
        return { open: partnersOpen, setOpen: setPartnersOpen };
      default:
        return { open: false, setOpen: () => {} };
    }
  };

  return (
    <SidebarContent className='flex flex-col justify-start items-start overflow-hidden'>
      <SidebarGroup>
        <SidebarGroupContent>
          <SidebarMenu className='space-y-0'>
            {adminNavItems.map(item => {
              const Icon = item.icon;
              const isActive = location.pathname === item.url;
              const dropdownState = getDropdownState(item.title);

              if (item.items) {
                // Dropdown menu item
                return (
                  <div
                    key={item.title}
                    className='self-stretch flex flex-col justify-start items-start'
                  >
                    <div
                      className={cn(
                        'self-stretch inline-flex justify-between items-center cursor-pointer hover:bg-gray-100',
                        isActive && 'bg-violet-100'
                      )}
                      onClick={() => dropdownState.setOpen(!dropdownState.open)}
                    >
                      <div className='w-52 flex justify-between items-center'>
                        <div className='flex-1 inline-flex flex-col justify-start items-start gap-2.5'>
                          <div className='self-stretch py-4 inline-flex justify-between items-center'>
                            <div className='pl-5 flex justify-start items-center gap-2.5'>
                              <div className='w-4 h-4 inline-flex flex-col justify-center items-center gap-2.5'>
                                <Icon className='w-3.5 h-2.5 outline outline-[1.50px] outline-offset-[-0.75px] outline-zinc-500' />
                              </div>
                              <div className='flex justify-center items-center gap-2.5'>
                                <div
                                  className={cn(
                                    "justify-start text-sm font-semibold font-['Plus_Jakarta_Sans']",
                                    isActive ? 'text-risd-blue-500' : 'text-zinc-500'
                                  )}
                                >
                                  {item.title}
                                </div>
                              </div>
                            </div>
                            <div className='pr-2.5 flex justify-start items-center gap-2.5'>
                              <ChevronDown
                                className={cn(
                                  'w-3 h-1.5 text-blue-500 transition-transform duration-200',
                                  dropdownState.open && 'rotate-180'
                                )}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {dropdownState.open && (
                      <div className='self-stretch flex flex-col justify-start items-start'>
                        {item.items.map(subItem => {
                          const isSubActive = location.pathname === subItem.url;
                          return (
                            <div
                              key={subItem.title}
                              className={cn(
                                'self-stretch border-l-[5px] inline-flex justify-between items-center cursor-pointer hover:bg-gray-100',
                                isSubActive ? 'bg-violet-100 border-risd-blue-500' : ''
                              )}
                              onClick={() => navigate(subItem.url)}
                            >
                              <div className='w-52 flex justify-between items-center'>
                                <div className='flex-1 inline-flex flex-col justify-start items-start gap-2.5'>
                                  <div className='self-stretch py-4 inline-flex justify-between items-center'>
                                    <div className='pl-10 flex justify-start items-center gap-2.5'>
                                      <div className='flex justify-center items-center gap-2.5'>
                                        <div
                                          className={cn(
                                            "justify-start text-sm font-semibold font-['Plus_Jakarta_Sans']",
                                            isSubActive
                                              ? 'text-risd-blue-500'
                                              : 'text-zinc-400 font-medium'
                                          )}
                                        >
                                          {subItem.title}
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }

              // Regular menu item
              return (
                <div
                  key={item.title}
                  className={cn(
                    'self-stretch inline-flex justify-between items-center cursor-pointer hover:bg-gray-100',
                    isActive && 'bg-violet-100'
                  )}
                  onClick={() => navigate(item.url)}
                >
                  <div className='w-52 py-4 flex justify-between items-center'>
                    <div className='pl-5 flex justify-start items-center gap-2.5'>
                      <div className='w-4 h-4 inline-flex flex-col justify-start items-start gap-2.5'>
                        <div className='w-3.5 h-3.5 relative overflow-hidden'>
                          <Icon className='w-2.5 h-2.5 outline outline-[1.50px] outline-offset-[-0.75px] outline-zinc-500' />
                        </div>
                      </div>
                      <div className='flex justify-center items-center gap-2.5'>
                        <div
                          className={cn(
                            "justify-start text-sm font-medium font-['Plus_Jakarta_Sans']",
                            isActive ? 'text-risd-blue-500 font-semibold' : 'text-zinc-400'
                          )}
                        >
                          {item.title}
                        </div>
                      </div>
                    </div>
                    <div className='pr-2.5 flex justify-start items-center gap-2.5'>
                      <div className='w-5 px-1 py-1.5 inline-flex flex-col justify-start items-start gap-2.5'>
                        <div className='w-3 h-1.5 bg-blue-500' />
                      </div>
                    </div>
                  </div>
                </div>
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
      {/* Header positioned above everything */}
      <div className='fixed top-0 left-0 right-0 z-50'>
        <AdminHeader />
      </div>

      <UISidebar collapsible='icon' className='border-r border-gray-200 w-60'>
        <div className='bg-gray-50 pt-20 pb-2.5'>
          <AdminSidebarMenuContent />
        </div>
        <SidebarFooter>
          <div className='p-4 text-sm text-[#9ea0a6] font-medium'>Admin Portal v1.0</div>
        </SidebarFooter>
        <SidebarRail />
      </UISidebar>
      <SidebarInset className='pt-[75px]'>
        <div className='flex flex-1 flex-col gap-4 p-6 bg-gray-50 min-h-screen'>
          <AutoBreadcrumb />
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
