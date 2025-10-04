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
    window.location.href = '/admin/login';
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

// Component that uses the useSidebar hook - EXACT COPY of partner sidebar
function AdminSidebarMenuContent() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isMobile, setOpenMobile } = useSidebar();

  // Track previous pathname to detect actual navigation
  const prevPathnameRef = React.useRef(location.pathname);

  // Initialize dropdown states from localStorage or default to false
  const [loansOpen, setLoansOpen] = React.useState(() => {
    try {
      const saved = localStorage.getItem('admin-sidebar-loans-open');
      return saved ? JSON.parse(saved) : false;
    } catch {
      return false;
    }
  });
  const [mutualFundsOpen, setMutualFundsOpen] = React.useState(() => {
    try {
      const saved = localStorage.getItem('admin-sidebar-mutual-funds-open');
      return saved ? JSON.parse(saved) : false;
    } catch {
      return false;
    }
  });
  const [partnersOpen, setPartnersOpen] = React.useState(() => {
    try {
      const saved = localStorage.getItem('admin-sidebar-partners-open');
      return saved ? JSON.parse(saved) : false;
    } catch {
      return false;
    }
  });

  // Helper function to check if a route is active
  const isActive = (path: string) => location.pathname === path;
  const isParentActive = (paths: string[]) =>
    paths.some(path => location.pathname.startsWith(path));

  // Helper function to check if a submenu item is active (including nested routes)
  const isSubMenuActive = (path: string) => {
    if (location.pathname === path) return true;
    // Check if current path starts with the submenu path (for nested routes)
    return location.pathname.startsWith(path + '/');
  };

  // Save dropdown states to localStorage when they change
  React.useEffect(() => {
    try {
      localStorage.setItem('admin-sidebar-loans-open', JSON.stringify(loansOpen));
    } catch (error) {
      console.warn('Failed to save admin-sidebar-loans-open:', error);
    }
  }, [loansOpen]);

  React.useEffect(() => {
    try {
      localStorage.setItem('admin-sidebar-mutual-funds-open', JSON.stringify(mutualFundsOpen));
    } catch (error) {
      console.warn('Failed to save admin-sidebar-mutual-funds-open:', error);
    }
  }, [mutualFundsOpen]);

  React.useEffect(() => {
    try {
      localStorage.setItem('admin-sidebar-partners-open', JSON.stringify(partnersOpen));
    } catch (error) {
      console.warn('Failed to save admin-sidebar-partners-open:', error);
    }
  }, [partnersOpen]);

  // Auto-expand parent menus based on current route only on initial route changes
  React.useEffect(() => {
    const savedLoans = localStorage.getItem('admin-sidebar-loans-open');
    const savedMutualFunds = localStorage.getItem('admin-sidebar-mutual-funds-open');
    const savedPartners = localStorage.getItem('admin-sidebar-partners-open');

    // Only auto-expand if user hasn't manually set a preference
    if (location.pathname.startsWith('/admin/loans') && savedLoans === null) {
      setLoansOpen(true);
    }
    if (location.pathname.startsWith('/admin/mutual-funds') && savedMutualFunds === null) {
      setMutualFundsOpen(true);
    }
    if (location.pathname.startsWith('/admin/partners') && savedPartners === null) {
      setPartnersOpen(true);
    }
  }, [location.pathname]);

  // Auto-close mobile sidebar when route changes (but not on initial load)
  React.useEffect(() => {
    if (isMobile && prevPathnameRef.current !== location.pathname) {
      setOpenMobile(false);
    }
    prevPathnameRef.current = location.pathname;
  }, [location.pathname, isMobile, setOpenMobile]);

  // Navigation handler
  const handleNavigation = (path: string) => {
    navigate(path);
  };

  return (
    <SidebarContent className='overflow-y-auto p-0 pb-4 scrollbar-hide'>
      {/* Home */}
      <SidebarGroup>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuSubButton
                onClick={() => handleNavigation('/admin')}
                className={cn(
                  'transition-colors duration-200 h-12 cursor-pointer',
                  isActive('/admin') &&
                    '!bg-[#EAEEFD] !text-[#2F52EB] font-semibold border-l-[5px] border-[#2F52EB]'
                )}
              >
                <HomeIcon />
                <span>Home</span>
              </SidebarMenuSubButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>

      {/* Loans */}
      <SidebarGroup>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setLoansOpen((o: boolean) => !o)}
                className={cn(
                  'transition-colors duration-200 h-12 cursor-pointer',
                  isParentActive(['/admin/loans']) &&
                    ' font-semibold text-[#2f52eb]  hover:bg-[#e6eeff] hover:text-[#2f52eb]'
                )}
              >
                <FileText />
                <span>Loans</span>
                <ChevronDown
                  className={cn(
                    'transition-transform duration-200 ml-auto',
                    loansOpen ? 'rotate-180' : 'rotate-0'
                  )}
                />
              </SidebarMenuButton>
              {loansOpen && (
                <SidebarMenuSub>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton
                      onClick={() => handleNavigation('/admin/loans/dashboard')}
                      isActive={isSubMenuActive('/admin/loans/dashboard')}
                      className={cn(
                        'transition-colors duration-200 h-12 cursor-pointer',
                        isSubMenuActive('/admin/loans/dashboard') &&
                          '!bg-[#EAEEFD] !text-[#2F52EB] font-semibold border-l-[5px] border-[#2F52EB]'
                      )}
                    >
                      Dashboard
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton
                      onClick={() => handleNavigation('/admin/loans/applicants')}
                      isActive={isSubMenuActive('/admin/loans/applicants')}
                      className={cn(
                        'transition-colors duration-200 h-12 cursor-pointer',
                        isSubMenuActive('/admin/loans/applicants') &&
                          '!bg-[#EAEEFD] !text-[#2F52EB] font-semibold border-l-[5px] border-[#2F52EB]'
                      )}
                    >
                      Loan Applicants
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton
                      onClick={() => handleNavigation('/admin/loans/lenders')}
                      isActive={isSubMenuActive('/admin/loans/lenders')}
                      className={cn(
                        'transition-colors duration-200 h-12 cursor-pointer',
                        isSubMenuActive('/admin/loans/lenders') &&
                          '!bg-[#EAEEFD] !text-[#2F52EB] font-semibold border-l-[5px] border-[#2F52EB]'
                      )}
                    >
                      Lenders
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton
                      onClick={() => handleNavigation('/admin/loans/payouts')}
                      isActive={isSubMenuActive('/admin/loans/payouts')}
                      className={cn(
                        'transition-colors duration-200 h-12 cursor-pointer',
                        isSubMenuActive('/admin/loans/payouts') &&
                          '!bg-[#EAEEFD] !text-[#2F52EB] font-semibold border-l-[5px] border-[#2F52EB]'
                      )}
                    >
                      Payouts
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                </SidebarMenuSub>
              )}
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>

      {/* Mutual Funds */}
      <SidebarGroup>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setMutualFundsOpen((o: boolean) => !o)}
                className={cn(
                  'transition-colors duration-200 h-12 cursor-pointer',
                  isParentActive(['/admin/mutual-funds']) &&
                    ' font-semibold text-[#2f52eb]  hover:bg-[#e6eeff] hover:text-[#2f52eb]'
                )}
              >
                <MutualFundsIcon />
                <span>Mutual Funds</span>
                <ChevronDown
                  className={cn(
                    'transition-transform duration-200 ml-auto',
                    mutualFundsOpen ? 'rotate-180' : 'rotate-0'
                  )}
                />
              </SidebarMenuButton>
              {mutualFundsOpen && (
                <SidebarMenuSub>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton
                      onClick={() => handleNavigation('/admin/mutual-funds/dashboard')}
                      isActive={isSubMenuActive('/admin/mutual-funds/dashboard')}
                      className={cn(
                        'transition-colors duration-200 h-12 cursor-pointer',
                        isSubMenuActive('/admin/mutual-funds/dashboard') &&
                          '!bg-[#EAEEFD] !text-[#2F52EB] font-semibold border-l-[5px] border-[#2F52EB]'
                      )}
                    >
                      Dashboard
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton
                      onClick={() => handleNavigation('/admin/mutual-funds/clients')}
                      isActive={isSubMenuActive('/admin/mutual-funds/clients')}
                      className={cn(
                        'transition-colors duration-200 h-12 cursor-pointer',
                        isSubMenuActive('/admin/mutual-funds/clients') &&
                          '!bg-[#EAEEFD] !text-[#2F52EB] font-semibold border-l-[5px] border-[#2F52EB]'
                      )}
                    >
                      Clients
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton
                      onClick={() => handleNavigation('/admin/mutual-funds/proposals')}
                      isActive={isSubMenuActive('/admin/mutual-funds/proposals')}
                      className={cn(
                        'transition-colors duration-200 h-12 cursor-pointer',
                        isSubMenuActive('/admin/mutual-funds/proposals') &&
                          '!bg-[#EAEEFD] !text-[#2F52EB] font-semibold border-l-[5px] border-[#2F52EB]'
                      )}
                    >
                      Proposals
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton
                      onClick={() => handleNavigation('/admin/mutual-funds/transactions')}
                      isActive={isSubMenuActive('/admin/mutual-funds/transactions')}
                      className={cn(
                        'transition-colors duration-200 h-12 cursor-pointer',
                        isSubMenuActive('/admin/mutual-funds/transactions') &&
                          '!bg-[#EAEEFD] !text-[#2F52EB] font-semibold border-l-[5px] border-[#2F52EB]'
                      )}
                    >
                      Transactions
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton
                      onClick={() => handleNavigation('/admin/mutual-funds/earnings')}
                      isActive={isSubMenuActive('/admin/mutual-funds/earnings')}
                      className={cn(
                        'transition-colors duration-200 h-12 cursor-pointer',
                        isSubMenuActive('/admin/mutual-funds/earnings') &&
                          '!bg-[#EAEEFD] !text-[#2F52EB] font-semibold border-l-[5px] border-[#2F52EB]'
                      )}
                    >
                      Earnings
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton
                      onClick={() => handleNavigation('/admin/mutual-funds/payouts')}
                      isActive={isSubMenuActive('/admin/mutual-funds/payouts')}
                      className={cn(
                        'transition-colors duration-200 h-12 cursor-pointer',
                        isSubMenuActive('/admin/mutual-funds/payouts') &&
                          '!bg-[#EAEEFD] !text-[#2F52EB] font-semibold border-l-[5px] border-[#2F52EB]'
                      )}
                    >
                      Payouts
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                </SidebarMenuSub>
              )}
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>

      {/* Partners */}
      <SidebarGroup className='mb-4'>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setPartnersOpen((o: boolean) => !o)}
                className={cn(
                  'transition-colors duration-200 h-12 cursor-pointer',
                  isParentActive(['/admin/partners']) &&
                    'font-semibold text-[#2f52eb] hover:bg-[#e6eeff] hover:text-[#2f52eb]'
                )}
              >
                <PartnersIcon />
                <span>Partners</span>
                <ChevronDown
                  className={cn(
                    'transition-transform duration-200 ml-auto',
                    partnersOpen ? 'rotate-180' : 'rotate-0'
                  )}
                />
              </SidebarMenuButton>
              {partnersOpen && (
                <SidebarMenuSub>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton
                      onClick={() => handleNavigation('/admin/partners')}
                      isActive={isSubMenuActive('/admin/partners')}
                      className={cn(
                        'transition-colors duration-200 h-12 cursor-pointer',
                        isSubMenuActive('/admin/partners') &&
                          '!bg-[#EAEEFD] !text-[#2F52EB] font-semibold border-l-[5px] border-[#2F52EB]'
                      )}
                    >
                      Partners
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                </SidebarMenuSub>
              )}
            </SidebarMenuItem>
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

      <UISidebar collapsible='icon' className='border-r border-gray-200 '>
        <div className='flex flex-col h-full bg-gray-50 pt-20'>
          <div className='flex-1 overflow-y-auto scrollbar-hide pb-2'>
            <AdminSidebarMenuContent />
          </div>
          <SidebarFooter className='border-t border-gray-200 bg-gray-50'>
            <div className='p-4 text-sm text-[#9ea0a6] font-medium'>Admin Portal v1.0</div>
          </SidebarFooter>
        </div>
        {/* <SidebarRail /> */}
      </UISidebar>
      <SidebarInset className='pt-[75px]'>
        <div className='flex flex-1 flex-col bg-gray-50 min-h-screen'>
          <AutoBreadcrumb />
          <div className='flex flex-1 flex-col gap-4 p-6'>{children}</div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
