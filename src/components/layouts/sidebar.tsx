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
  SidebarProvider,
  SidebarRail,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  useSidebar,
} from '@/components/ui/sidebar';
import { Home, ChartLine, GraduationCap, ChevronDown, Shield } from 'lucide-react';
import * as React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import Header from '@/components/layouts/header';
import AutoBreadcrumb from '@/components/layouts/auto-breadcrumb';
import { useProfile } from '@/modules/partner/features/profile/hooks/useProfile';

type AppSidebarProps = {
  children?: React.ReactNode;
};

// Component that uses the useSidebar hook
function SidebarMenuContent() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isMobile, setOpenMobile } = useSidebar();
  const { data: profile } = useProfile();

  // Check if mutual funds is activated
  const isMutualFundsActive = profile?.partner?.profile?.products?.mutualFund?.status === 'ACTIVE';

  // Check if education loan is activated
  const isEduLoanActive = profile?.partner?.profile?.products?.educationLoan?.status === 'ACTIVE';

  // Check if user has admin privileges
  const isAdmin =
    profile?.partner?.profile?.role === 'ADMIN' ||
    profile?.partner?.profile?.isAdmin === true ||
    profile?.partner?.profile?.permissions?.includes('ADMIN');

  // Track previous pathname to detect actual navigation
  const prevPathnameRef = React.useRef(location.pathname);

  // Initialize dropdown states from localStorage or default to false
  const [mfOpen, setMfOpen] = React.useState(() => {
    try {
      const saved = localStorage.getItem('sidebar-mf-open');
      return saved ? JSON.parse(saved) : false;
    } catch {
      return false;
    }
  });
  const [elOpen, setElOpen] = React.useState(() => {
    try {
      const saved = localStorage.getItem('sidebar-el-open');
      return saved ? JSON.parse(saved) : false;
    } catch {
      return false;
    }
  });
  const [adminOpen, setAdminOpen] = React.useState(() => {
    try {
      const saved = localStorage.getItem('sidebar-admin-open');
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
      localStorage.setItem('sidebar-mf-open', JSON.stringify(mfOpen));
    } catch (error) {
      console.warn('Failed to save sidebar-mf-open:', error);
    }
  }, [mfOpen]);

  React.useEffect(() => {
    try {
      localStorage.setItem('sidebar-el-open', JSON.stringify(elOpen));
    } catch (error) {
      console.warn('Failed to save sidebar-el-open:', error);
    }
  }, [elOpen]);

  React.useEffect(() => {
    try {
      localStorage.setItem('sidebar-admin-open', JSON.stringify(adminOpen));
    } catch (error) {
      console.warn('Failed to save sidebar-admin-open:', error);
    }
  }, [adminOpen]);

  // Auto-expand parent menus based on current route only on initial route changes
  React.useEffect(() => {
    const savedMf = localStorage.getItem('sidebar-mf-open');
    const savedEl = localStorage.getItem('sidebar-el-open');
    const savedAdmin = localStorage.getItem('sidebar-admin-open');

    // Only auto-expand if user hasn't manually set a preference
    if (location.pathname.startsWith('/mutual-fund') && savedMf === null) {
      setMfOpen(true);
    }
    if (location.pathname.startsWith('/edu-loan') && savedEl === null) {
      setElOpen(true);
    }
    if (location.pathname.startsWith('/admin') && savedAdmin === null) {
      setAdminOpen(true);
    }
  }, [location.pathname]);

  // Auto-close mobile sidebar when route changes (but not on initial load)
  React.useEffect(() => {
    if (isMobile && prevPathnameRef.current !== location.pathname) {
      setOpenMobile(false);
    }
    prevPathnameRef.current = location.pathname;
  }, [location.pathname, isMobile, setOpenMobile]);

  // Navigation handler to prevent page refresh
  const handleNavigation = (path: string) => {
    // If mutual fund route and not activated, redirect to inactive page
    if (path.startsWith('/mutual-fund') && !isMutualFundsActive) {
      navigate('/mutual-fund/inactive');
      return;
    }
    navigate(path);
  };

  return (
    <SidebarContent className='overflow-y-auto p-0 pb-4 scrollbar-hide'>
      {/* Brand bar */}

      <SidebarGroup>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuSubButton
                onClick={() => handleNavigation('/')}
                className={cn(
                  'transition-colors duration-200 h-12 cursor-pointer',
                  isActive('/') &&
                    'bg-[#EAEEFD] text-[#2F52EB] font-semibold border-l-[5px] border-[#2F52EB]'
                )}
              >
                <Home />
                <span>Home</span>
              </SidebarMenuSubButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>

      <SidebarGroup>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setMfOpen((o: boolean) => !o)}
                className={cn(
                  'transition-colors duration-200 h-12 cursor-pointer',
                  isParentActive(['/mutual-fund']) &&
                    ' font-semibold text-[#2f52eb]  hover:bg-[#e6eeff] hover:text-[#2f52eb]'
                )}
              >
                {/* <img src={WalletIcon} alt="Wallet" className="w-5 h-5" /> */}
                <ChartLine />
                <span>Mutual funds</span>
                <ChevronDown
                  className={cn(
                    'transition-transform duration-200 ml-auto',
                    mfOpen ? 'rotate-180' : 'rotate-0'
                  )}
                />
              </SidebarMenuButton>
              {mfOpen && (
                <SidebarMenuSub>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton
                      onClick={() => handleNavigation('/mutual-fund')}
                      isActive={isSubMenuActive('/mutual-fund')}
                      className={cn(
                        'transition-colors duration-200 h-12 cursor-pointer',
                        isSubMenuActive('/mutual-fund') &&
                          '!bg-[#EAEEFD] text-[#2F52EB] font-semibold border-l-[5px] border-[#2F52EB]'
                      )}
                    >
                      Dashboard
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton
                      onClick={() => handleNavigation('/mutual-fund/clients')}
                      isActive={isSubMenuActive('/mutual-fund/clients')}
                      className={cn(
                        'transition-colors duration-200 h-12 cursor-pointer',
                        !isMutualFundsActive && 'opacity-50 cursor-not-allowed text-gray-400',
                        isSubMenuActive('/mutual-fund/clients') &&
                          'bg-[#EAEEFD] text-[#2F52EB] font-semibold border-l-[5px] border-[#2F52EB]'
                      )}
                    >
                      Clients
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton
                      onClick={() => handleNavigation('/mutual-fund/proposal')}
                      isActive={isSubMenuActive('/mutual-fund/proposal')}
                      className={cn(
                        'transition-colors duration-200 h-12 cursor-pointer',
                        !isMutualFundsActive && 'opacity-50 cursor-not-allowed text-gray-400',
                        isSubMenuActive('/mutual-fund/proposal') &&
                          'bg-[#EAEEFD] text-[#2F52EB] font-semibold border-l-[5px] border-[#2F52EB]'
                      )}
                    >
                      Proposal
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton
                      onClick={() => handleNavigation('/mutual-fund/transactions')}
                      isActive={isSubMenuActive('/mutual-fund/transactions')}
                      className={cn(
                        'transition-colors duration-200 h-12 cursor-pointer',
                        !isMutualFundsActive && 'opacity-50 cursor-not-allowed text-gray-400',
                        isSubMenuActive('/mutual-fund/transactions') &&
                          'bg-[#EAEEFD] text-[#2F52EB] font-semibold border-l-[5px] border-[#2F52EB]'
                      )}
                    >
                      Transactions
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton
                      onClick={() => handleNavigation('/mutual-fund/earnings')}
                      isActive={isSubMenuActive('/mutual-fund/earnings')}
                      className={cn(
                        'transition-colors duration-200 h-12 cursor-pointer',
                        !isMutualFundsActive && 'opacity-50 cursor-not-allowed text-gray-400',
                        isSubMenuActive('/mutual-fund/earnings') &&
                          'bg-[#EAEEFD] text-[#2F52EB] font-semibold border-l-[5px] border-[#2F52EB]'
                      )}
                    >
                      Earnings
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton
                      onClick={() => handleNavigation('/mutual-fund/payout')}
                      isActive={isSubMenuActive('/mutual-fund/payout')}
                      className={cn(
                        'transition-colors duration-200 h-12 cursor-pointer',
                        !isMutualFundsActive && 'opacity-50 cursor-not-allowed text-gray-400',
                        isSubMenuActive('/mutual-fund/payout') &&
                          'bg-[#EAEEFD] text-[#2F52EB] font-semibold border-l-[5px] border-[#2F52EB]'
                      )}
                    >
                      Payout
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                </SidebarMenuSub>
              )}
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>

      <SidebarGroup className='mb-4'>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setElOpen((o: boolean) => !o)}
                className={cn(
                  'transition-colors duration-200 h-12 cursor-pointer',
                  isParentActive(['/edu-loan']) &&
                    'font-semibold text-[#2f52eb] hover:bg-[#e6eeff] hover:text-[#2f52eb]'
                )}
              >
                {/* <img src={EducationIcon} alt="Education" className="w-5 h-5" /> */}
                <GraduationCap />
                <span>Education loans</span>
                <ChevronDown
                  className={cn(
                    'transition-transform duration-200 ml-auto',
                    elOpen ? 'rotate-180' : 'rotate-0'
                  )}
                />
              </SidebarMenuButton>
              {elOpen && (
                <SidebarMenuSub>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton
                      onClick={() => handleNavigation('/edu-loan')}
                      isActive={isActive('/edu-loan')}
                      className={cn(
                        'transition-colors duration-200 h-12 cursor-pointer',
                        isActive('/edu-loan') &&
                          '!bg-[#EAEEFD] text-[#2F52EB] font-semibold border-l-[5px] border-[#2F52EB]'
                      )}
                    >
                      Dashboard
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton
                      onClick={() => handleNavigation('/edu-loan/leads')}
                      isActive={isSubMenuActive('/edu-loan/leads')}
                      className={cn(
                        'transition-colors duration-200 h-12 cursor-pointer',
                        !isEduLoanActive && 'opacity-50 cursor-not-allowed text-gray-400',
                        isSubMenuActive('/edu-loan/leads') &&
                          'bg-[#EAEEFD] text-[#2F52EB] font-semibold border-l-[5px] border-[#2F52EB]'
                      )}
                    >
                      Leads
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton
                      onClick={() => handleNavigation('/edu-loan/earnings')}
                      isActive={isSubMenuActive('/edu-loan/earnings')}
                      className={cn(
                        'transition-colors duration-200 h-12 cursor-pointer',
                        !isEduLoanActive && 'opacity-50 cursor-not-allowed text-gray-400',
                        isSubMenuActive('/edu-loan/earnings') &&
                          'bg-[#EAEEFD] text-[#2F52EB] font-semibold border-l-[5px] border-[#2F52EB]'
                      )}
                    >
                      Earnings
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton
                      onClick={() => handleNavigation('/edu-loan/payout')}
                      isActive={isSubMenuActive('/edu-loan/payout')}
                      className={cn(
                        'transition-colors duration-200 h-12 cursor-pointer',
                        !isEduLoanActive && 'opacity-50 cursor-not-allowed text-gray-400',
                        isSubMenuActive('/edu-loan/payout') &&
                          'bg-[#EAEEFD] text-[#2F52EB] font-semibold border-l-[5px] border-[#2F52EB]'
                      )}
                    >
                      Payout
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                </SidebarMenuSub>
              )}
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>

      {/* Admin Section - Only visible to admin users */}
      {isAdmin && (
        <SidebarGroup className='mb-4'>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  onClick={() => setAdminOpen((o: boolean) => !o)}
                  className={cn(
                    'transition-colors duration-200 h-12 cursor-pointer',
                    isParentActive(['/admin']) &&
                      'font-semibold text-[#2f52eb] hover:bg-[#e6eeff] hover:text-[#2f52eb]'
                  )}
                >
                  <Shield />
                  <span>Admin Panel</span>
                  <ChevronDown
                    className={cn(
                      'transition-transform duration-200 ml-auto',
                      adminOpen ? 'rotate-180' : 'rotate-0'
                    )}
                  />
                </SidebarMenuButton>
                {adminOpen && (
                  <SidebarMenuSub>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton
                        onClick={() => handleNavigation('/admin')}
                        isActive={isActive('/admin')}
                        className={cn(
                          'transition-colors duration-200 h-12 cursor-pointer',
                          isActive('/admin') &&
                            'bg-[#EAEEFD] text-[#2F52EB] font-semibold border-l-[5px] border-[#2F52EB]'
                        )}
                      >
                        Dashboard
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton
                        onClick={() => handleNavigation('/admin/clients')}
                        isActive={isSubMenuActive('/admin/clients')}
                        className={cn(
                          'transition-colors duration-200 h-12 cursor-pointer',
                          isSubMenuActive('/admin/clients') &&
                            'bg-[#EAEEFD] text-[#2F52EB] font-semibold border-l-[5px] border-[#2F52EB]'
                        )}
                      >
                        Clients
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton
                        onClick={() => handleNavigation('/admin/loans/dashboard')}
                        isActive={isSubMenuActive('/admin/loans/dashboard')}
                        className={cn(
                          'transition-colors duration-200 h-12 cursor-pointer',
                          isSubMenuActive('/admin/loans/dashboard') &&
                            'bg-[#EAEEFD] text-[#2F52EB] font-semibold border-l-[5px] border-[#2F52EB]'
                        )}
                      >
                        Loan Dashboard
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton
                        onClick={() => handleNavigation('/admin/loans/applicants')}
                        isActive={isSubMenuActive('/admin/loans/applicants')}
                        className={cn(
                          'transition-colors duration-200 h-12 cursor-pointer',
                          isSubMenuActive('/admin/loans/applicants') &&
                            'bg-[#EAEEFD] text-[#2F52EB] font-semibold border-l-[5px] border-[#2F52EB]'
                        )}
                      >
                        Loan Applicants
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  </SidebarMenuSub>
                )}
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      )}
    </SidebarContent>
  );
}

export default function AppLayout({ children }: AppSidebarProps) {
  return (
    <SidebarProvider>
      <div className='flex h-screen w-full flex-col'>
        <Header />
        <div className='flex flex-1 overflow-hidden'>
          <UISidebar
            collapsible='offcanvas'
            side='left'
            variant='sidebar'
            className='bg-white relative z-[60]'
          >
            <SidebarMenuContent />
            <SidebarFooter />
            <SidebarRail />
          </UISidebar>

          <SidebarInset className='flex-1 flex flex-col min-w-0 w-full'>
            <main className='flex-1 overflow-y-auto bg-[#f9faff]'>
              <AutoBreadcrumb />
              <div className='py-4'>{children}</div>
            </main>
          </SidebarInset>
        </div>
      </div>
    </SidebarProvider>
  );
}
