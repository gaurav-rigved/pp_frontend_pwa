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
import { colors, typography, layout } from '@/modules/admin/constants/theme';
import '@/modules/admin/styles/fonts.css';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

type AdminAppSidebarProps = {
  children?: React.ReactNode;
};

// Admin Header Component
function AdminHeader() {
  const { user, logout } = useAuthStore();
  const [initials, setInitials] = useState('AG');
  const [showLogoutModal, setShowLogoutModal] = useState(false);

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

  const handleLogoutClick = () => {
    setShowLogoutModal(true);
  };

  const handleLogoutConfirm = () => {
    // Clear all tokens from localStorage
    localStorage.removeItem('admin_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user_role');
    localStorage.removeItem('token');
    localStorage.removeItem('auth_token');

    // Clear any other auth-related storage
    sessionStorage.removeItem('admin_token');
    sessionStorage.removeItem('refresh_token');
    sessionStorage.removeItem('user_role');
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('auth_token');

    // Call logout from store if available
    if (logout) {
      logout();
    }

    // Close modal
    setShowLogoutModal(false);

    // Force redirect to admin login with page reload to ensure clean state
    window.location.href = '/admin/login';
  };

  const handleLogoutCancel = () => {
    setShowLogoutModal(false);
  };

  const headerStyle = {
    backgroundColor: colors.primary.header,
    padding: layout.header.padding,
    height: layout.header.height,
    fontFamily: typography.fontFamily.sans.join(', '),
  };

  const logoContainerStyle = {
    height: '23px',
    width: '120px',
  };

  const avatarStyle = {
    backgroundColor: '#9faff6',
    borderRadius: '100px',
    width: '2rem',
    height: '2rem',
  };

  const userNameStyle = {
    color: '#EAEEFD',
    fontFamily: 'Manrope',
    fontSize: '0.875rem',
    fontStyle: 'normal',
    fontWeight: 600,
    lineHeight: '0.875rem' /* 100% */,
  };

  const userRoleStyle = {
    color: '#9FAFF6',
    fontFamily: 'Manrope',
    fontSize: '0.75rem',
    fontStyle: 'normal',
    fontWeight: 400,
    lineHeight: '0.75rem' /* 100% */,
  };

  return (
    <div
      className='box-border content-stretch flex items-center justify-between relative w-full admin-theme'
      style={headerStyle}
    >
      <div style={logoContainerStyle}>
        <img alt='EduFund Logo' className='block max-w-none size-full' src='/logo.svg' />
      </div>

      {/* User Profile Section with Dropdown */}
      <DropdownMenu.Root>
        <DropdownMenu.Trigger asChild>
          <button className='flex items-center gap-3 cursor-pointer'>
            <div
              style={avatarStyle}
              className='flex items-center justify-center text-white font-semibold'
            >
              {initials}
            </div>
            <div className='flex flex-col gap-1'>
              <div className='flex items-center gap-2'>
                <p style={userNameStyle}>{user?.name || 'Yash Gupta'}</p>
                <svg
                  width='20'
                  height='20'
                  viewBox='0 0 20 20'
                  fill='none'
                  xmlns='http://www.w3.org/2000/svg'
                >
                  <path
                    fillRule='evenodd'
                    clipRule='evenodd'
                    d='M5.293 7.293C5.48053 7.10553 5.73484 7 6 7H14C14.2652 7 14.5195 7.10553 14.707 7.293C14.8945 7.48053 15 7.73484 15 8C15 8.26516 14.8945 8.51947 14.707 8.707L10.707 12.707C10.5195 12.8945 10.2652 13 10 13C9.73484 13 9.48053 12.8945 9.293 12.707L5.293 8.707C5.10553 8.51947 5 8.26516 5 8C5 7.73484 5.10553 7.48053 5.293 7.293Z'
                    fill='white'
                  />
                </svg>
              </div>
              <div className='flex items-start'>
                <p style={userRoleStyle}>Admin</p>
              </div>
            </div>
          </button>
        </DropdownMenu.Trigger>

        <DropdownMenu.Portal>
          <DropdownMenu.Content
            sideOffset={8}
            className='z-50 min-w-48 rounded-md border border-white/10 bg-white p-1 text-slate-800 shadow-lg data-[state=open]:animate-in data-[side=bottom]:slide-in-from-top-1'
            style={{
              fontFamily: typography.fontFamily.sans.join(', '),
              borderRadius: '6px',
              backgroundColor: colors.background.white,
              border: `1px solid ${colors.border.light}`,
              boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
            }}
          >
            <DropdownMenu.Item
              className='flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm text-red-600 outline-hidden hover:bg-red-50'
              onClick={handleLogoutClick}
              style={{
                fontFamily: typography.fontFamily.sans.join(', '),
                fontSize: typography.fontSizes.sm,
                color: colors.status.error,
              }}
            >
              <LogOut className='size-4' />
              <span>Logout</span>
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>

      {/* Logout Confirmation Modal */}
      <Dialog open={showLogoutModal} onOpenChange={setShowLogoutModal}>
        <DialogContent
          className='admin-theme'
          style={{
            fontFamily: typography.fontFamily.sans.join(', '),
            backgroundColor: colors.background.white,
            border: `1px solid ${colors.border.default}`,
            borderRadius: '8px',
          }}
        >
          <DialogHeader>
            <DialogTitle
              style={{
                fontSize: typography.fontSizes.lg,
                fontWeight: typography.fontWeights.semibold,
                color: colors.text.primary,
              }}
            >
              Confirm Logout
            </DialogTitle>
            <DialogDescription
              style={{
                fontSize: typography.fontSizes.sm,
                color: colors.text.secondary,
                marginTop: '8px',
              }}
            >
              Are you sure you want to logout? You will need to sign in again to access the admin
              panel.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className='gap-2'>
            <Button
              variant='outline'
              onClick={handleLogoutCancel}
              style={{
                fontFamily: typography.fontFamily.sans.join(', '),
                fontSize: typography.fontSizes.sm,
                fontWeight: typography.fontWeights.medium,
                backgroundColor: colors.background.white,
                border: `1px solid ${colors.border.default}`,
                color: colors.text.primary,
              }}
            >
              No
            </Button>
            <Button
              onClick={handleLogoutConfirm}
              style={{
                fontFamily: typography.fontFamily.sans.join(', '),
                fontSize: typography.fontSizes.sm,
                fontWeight: typography.fontWeights.medium,
                backgroundColor: colors.status.error,
                color: colors.text.white,
              }}
            >
              Yes, Logout
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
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
                  'transition-colors duration-200 h-12 cursor-pointer admin-theme',
                  isActive('/admin') &&
                    `!bg-[${colors.background.secondary}] !text-[${colors.primary.button}] font-semibold border-l-[5px] border-[${colors.primary.button}]`
                )}
                style={{
                  fontFamily: typography.fontFamily.sans.join(', '),
                  fontSize: typography.fontSizes.sm,
                  fontWeight: typography.fontWeights.medium,
                }}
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
                  'transition-colors duration-200 h-12 cursor-pointer admin-theme',
                  isParentActive(['/admin/loans']) &&
                    'font-semibold hover:bg-[#e6eeff] hover:text-[#2f52eb]'
                )}
                style={{
                  fontFamily: typography.fontFamily.sans.join(', '),
                  fontSize: typography.fontSizes.sm,
                  fontWeight: typography.fontWeights.medium,
                  color: isParentActive(['/admin/loans'])
                    ? colors.primary.button
                    : colors.text.primary,
                }}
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

      <UISidebar
        collapsible='icon'
        className='border-r border-gray-200'
        style={{
          borderRight: `1px solid ${colors.border.default}`,
        }}
      >
        <div
          className='flex flex-col h-full pt-20 admin-theme'
          style={{
            backgroundColor: colors.background.page,
          }}
        >
          <div className='flex-1 overflow-y-auto scrollbar-hide pb-2'>
            <AdminSidebarMenuContent />
          </div>
          <SidebarFooter
            className='border-t border-gray-200'
            style={{
              borderTop: `1px solid ${colors.border.default}`,
              backgroundColor: colors.background.page,
            }}
          >
            <div
              className='p-4 text-sm font-medium'
              style={{
                color: colors.text.secondary,
                fontFamily: typography.fontFamily.sans.join(', '),
                fontSize: typography.fontSizes.sm,
                fontWeight: typography.fontWeights.medium,
              }}
            >
              Admin Portal v1.0
            </div>
          </SidebarFooter>
        </div>
        {/* <SidebarRail /> */}
      </UISidebar>
      <SidebarInset className='pt-[75px]'>
        <div
          className='flex flex-1 flex-col min-h-screen admin-theme'
          style={{
            backgroundColor: colors.background.page,
          }}
        >
          <AutoBreadcrumb />
          <div className='flex flex-1 flex-col gap-4 p-6'>{children}</div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
