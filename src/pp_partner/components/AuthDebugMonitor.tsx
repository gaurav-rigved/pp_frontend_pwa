import { useState, useEffect } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

/**
 * Debug component to monitor refresh token system
 * Add this temporarily to your app to see auth state in real-time
 *
 * Usage: <AuthDebugMonitor />
 */
export default function AuthDebugMonitor() {
  const authStore = useAuthStore();
  const [lastRefresh, setLastRefresh] = useState<Date | null>(null);
  const [apiCallCount, setApiCallCount] = useState(0);
  const [tokenExpiry, setTokenExpiry] = useState<Date | null>(null);

  // Decode JWT to get expiry time
  const decodeTokenExpiry = (token: string) => {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return new Date(payload.exp * 1000);
    } catch {
      return null;
    }
  };

  // Update token expiry when access token changes
  useEffect(() => {
    if (authStore.accessToken) {
      const expiry = decodeTokenExpiry(authStore.accessToken);
      setTokenExpiry(expiry);
      setLastRefresh(new Date());
    }
  }, [authStore.accessToken]);

  // Test API call function
  const testApiCall = async () => {
    try {
      setApiCallCount(prev => prev + 1);
      // Make a test API call that will trigger the interceptor
      const response = await fetch('/api/test', {
        headers: {
          Authorization: `Bearer ${authStore.accessToken}`,
          'Content-Type': 'application/json',
        },
      });
      console.log('Test API call response:', response.status);
    } catch (error) {
      console.log('Test API call error:', error);
    }
  };

  const timeUntilExpiry = tokenExpiry ? tokenExpiry.getTime() - Date.now() : 0;
  const minutesUntilExpiry = Math.floor(timeUntilExpiry / (1000 * 60));
  const secondsUntilExpiry = Math.floor((timeUntilExpiry % (1000 * 60)) / 1000);

  return (
    <Card className='fixed top-4 right-4 w-80 z-50 bg-white shadow-lg border-2'>
      <CardHeader className='pb-2'>
        <CardTitle className='text-sm flex items-center justify-between'>
          🔍 Auth Debug Monitor
          <Badge variant={authStore.accessToken ? 'default' : 'destructive'}>
            {authStore.accessToken ? 'Authenticated' : 'Not Authenticated'}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className='text-xs space-y-2'>
        {/* Token Status */}
        <div className='space-y-1'>
          <div className='flex justify-between'>
            <span>Access Token:</span>
            <Badge variant={authStore.accessToken ? 'default' : 'secondary'}>
              {authStore.accessToken ? '✅ Present' : '❌ Missing'}
            </Badge>
          </div>
          <div className='flex justify-between'>
            <span>Refresh Token:</span>
            <Badge variant={authStore.refreshToken ? 'default' : 'secondary'}>
              {authStore.refreshToken ? '✅ Present' : '❌ Missing'}
            </Badge>
          </div>
          <div className='flex justify-between'>
            <span>User Data:</span>
            <Badge variant={authStore.user ? 'default' : 'secondary'}>
              {authStore.user ? '✅ Present' : '❌ Missing'}
            </Badge>
          </div>
          <div className='flex justify-between'>
            <span>Refreshing:</span>
            <Badge variant={authStore.isRefreshing ? 'destructive' : 'secondary'}>
              {authStore.isRefreshing ? '🔄 Yes' : '✅ No'}
            </Badge>
          </div>
        </div>

        {/* Token Expiry */}
        {tokenExpiry && (
          <div className='border-t pt-2'>
            <div className='text-xs font-medium mb-1'>Token Expiry:</div>
            <div className='text-xs'>{tokenExpiry.toLocaleTimeString()}</div>
            <div className='text-xs'>
              {timeUntilExpiry > 0 ? (
                <span
                  className={minutesUntilExpiry < 2 ? 'text-red-600 font-bold' : 'text-green-600'}
                >
                  {minutesUntilExpiry}m {secondsUntilExpiry}s remaining
                </span>
              ) : (
                <span className='text-red-600 font-bold'>⚠️ Expired</span>
              )}
            </div>
          </div>
        )}

        {/* User Info */}
        {authStore.user && (
          <div className='border-t pt-2'>
            <div className='text-xs font-medium mb-1'>User:</div>
            <div className='text-xs'>
              {authStore.user.firstName} {authStore.user.lastName}
            </div>
            <div className='text-xs text-gray-500'>{authStore.user.email}</div>
          </div>
        )}

        {/* Last Refresh */}
        {lastRefresh && (
          <div className='border-t pt-2'>
            <div className='text-xs font-medium mb-1'>Last Token Update:</div>
            <div className='text-xs'>{lastRefresh.toLocaleTimeString()}</div>
          </div>
        )}

        {/* Test Controls */}
        <div className='border-t pt-2 space-y-2'>
          <Button
            size='sm'
            className='w-full text-xs'
            onClick={testApiCall}
            disabled={!authStore.accessToken}
          >
            Test API Call ({apiCallCount})
          </Button>

          <Button
            size='sm'
            variant='outline'
            className='w-full text-xs'
            onClick={() => {
              console.log('Current Auth State:', authStore);
              console.log('LocalStorage:', localStorage.getItem('partner-auth'));
            }}
          >
            Log Auth State
          </Button>
        </div>

        {/* Instructions */}
        <div className='border-t pt-2 text-xs text-gray-500'>
          💡 Watch the "Token Expiry" countdown. When it hits 0, the next API call should
          auto-refresh the token.
        </div>
      </CardContent>
    </Card>
  );
}
