import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

interface LogoutButtonProps {
  variant?: 'default' | 'outline' | 'ghost' | 'destructive';
  size?: 'sm' | 'default' | 'lg';
  showIcon?: boolean;
  className?: string;
}

export default function LogoutButton({
  variant = 'ghost',
  size = 'default',
  showIcon = true,
  className = '',
}: LogoutButtonProps) {
  const { logout, isLoggingOut } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <Button
      variant={variant}
      size={size}
      onClick={handleLogout}
      disabled={isLoggingOut}
      className={className}
    >
      {showIcon && <LogOut className='w-4 h-4 mr-2' />}
      {isLoggingOut ? 'Logging out...' : 'Logout'}
    </Button>
  );
}
