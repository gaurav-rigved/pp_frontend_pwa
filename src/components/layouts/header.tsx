import { useSidebar } from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { ChevronDown, LogOut, User, Link, Copy } from 'lucide-react';
import { HamburgerMenu } from '@/components/ui/hamburger-menu';
import logo from '@/assets/logo.png';
import { getBasicProfileDetails } from '@/utils/profileStorage';
import { useAuthStore } from '@/store/useAuthStore';
import { useProfile } from '@/modules/partner/features/profile/hooks/useProfile';
import { Partner } from '@/modules/partner/features/profile/types/profile';
import { useState, useEffect } from 'react';

export default function Header() {
  const { openMobile, toggleSidebar } = useSidebar();

  return (
    <header className='bg-[#05055D] text-white relative z-40 '>
      <div className='mx-auto flex h-16 max-w-screen-2xl items-center justify-between gap-3 px-3 sm:px-6'>
        <div className='flex items-center gap-3'>
          <HamburgerMenu
            isOpen={openMobile}
            onClick={toggleSidebar}
            className='text-white/90 hover:text-white md:hidden'
          />
          <img src={logo} alt='EduFund Logo' style={{ width: '100px', height: 'auto' }} />
        </div>

        <UserMenu />
      </div>
    </header>
  );
}

function UserMenu() {
  const { logout } = useAuthStore();
  const { data: profileData } = useProfile();
  const [profileDetails, setProfileDetails] = useState(getBasicProfileDetails());
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    // Check if user is admin
    const adminToken = localStorage.getItem('admin_token');
    const userRole = localStorage.getItem('user_role');
    setIsAdmin(adminToken === 'admin_session_token' && userRole === 'admin');

    // Listen for profile updates
    const handleStorageChange = () => {
      setProfileDetails(getBasicProfileDetails());
    };

    window.addEventListener('storage', handleStorageChange);

    // Also check for updates periodically
    const interval = setInterval(() => {
      setProfileDetails(getBasicProfileDetails());
    }, 1000);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  const handleLogout = () => {
    if (isAdmin) {
      // Clear admin session
      localStorage.removeItem('admin_token');
      localStorage.removeItem('user_role');
      window.location.href = '/admin-login';
    } else {
      logout();
      window.location.href = '/login';
    }
  };

  const handleProfileClick = () => {
    window.location.href = '/profile';
  };

  // Helper function to generate initials from name
  const generateInitials = (partner: Partner | null | undefined) => {
    if (partner?.fullName) {
      return partner.fullName
        .split(' ')
        .map((name: string) => name.charAt(0))
        .join('')
        .toUpperCase()
        .substring(0, 2);
    }
    if (partner?.personalDetails?.firstName) {
      const firstName = partner.personalDetails.firstName.charAt(0);
      const lastName = partner.personalDetails?.lastName?.charAt(0) || '';
      return (firstName + lastName).toUpperCase();
    }
    return null;
  };

  // Use live profile data first, then stored profile details, or fallback
  const livePartner = profileData?.partner;
  const displayName =
    livePartner?.fullName || profileDetails?.fullName || (isAdmin ? 'Admin' : 'Partner');
  const displayType = isAdmin
    ? 'Administrator'
    : livePartner?.partnerType || profileDetails?.partnerType || 'Individual';
  const initials =
    generateInitials(livePartner) || profileDetails?.initials || (isAdmin ? 'A' : 'P');

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button className='flex items-center gap-2 rounded-md px-2 py-1.5 text-white/90 outline-hidden transition hover:bg-white/10 hover:text-white'>
          <Avatar className='size-8'>
            <AvatarImage src='' alt='User avatar' />
            <AvatarFallback className='bg-white/20 text-white'>{initials}</AvatarFallback>
          </Avatar>
          <div className='hidden sm:block'>
            <div className='text-sm font-medium'>{displayName}</div>
            <div className='text-xs text-white/70'>{displayType}</div>
          </div>
          <ChevronDown className='size-4' />
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          sideOffset={8}
          className='z-50 min-w-48 rounded-md border border-white/10 bg-white p-1 text-slate-800 shadow-lg data-[state=open]:animate-in data-[side=bottom]:slide-in-from-top-1'
        >
          <DropdownMenu.Item
            className='flex cursor-pointer select-none items-center justify-between rounded-sm px-2 py-1.5 text-sm outline-hidden hover:bg-slate-100'
            onClick={handleProfileClick}
          >
            <div className='flex items-center gap-2'>
              <User className='size-4 text-slate-500' />
              <span className='text-slate-600'>Profile</span>
            </div>
            <ChevronDown className='size-4 text-blue-600 rotate-[-90deg]' />
          </DropdownMenu.Item>
          <DropdownMenu.Item className='flex cursor-pointer select-none items-center justify-between rounded-sm px-2 py-1.5 text-sm outline-hidden hover:bg-slate-100'>
            <div className='flex items-center gap-2'>
              <Link className='size-4 text-slate-500' />
              <span className='text-slate-600'>Client onboarding link</span>
            </div>
            <Copy className='size-4 text-blue-600' />
          </DropdownMenu.Item>
          <DropdownMenu.Separator className='my-1 h-px w-full bg-slate-200' />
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
  );
}
