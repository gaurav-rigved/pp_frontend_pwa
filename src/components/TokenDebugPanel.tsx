import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuthStore } from '@/store/useAuthStore';
import { tokenManager } from '@/utils/tokenManager';
import { authService } from '@/modules/partner/features/auth/services/auth.service';

type TokenInfo = {
  isExpired?: boolean;
  expiresAt?: string | null;
  userId?: string;
  userType?: string;
  issuedAt?: string;
  hasRefreshToken?: boolean;
  error?: string;
} | null;

export default function TokenDebugPanel(): React.ReactElement {
  const { token, refreshToken } = useAuthStore();
  const [tokenInfo, setTokenInfo] = useState<TokenInfo>(null);
  const [refreshResult, setRefreshResult] = useState<string>('');

  const checkTokenInfo = (): void => {
    if (!token) {
      setTokenInfo({ error: 'No token available' });
      return;
    }

    try {
      const { expiresAt, isExpired } = tokenManager.getTokenExpiry(token);
      const payload = JSON.parse(atob(token.split('.')[1]));

      setTokenInfo({
        isExpired,
        expiresAt: expiresAt ? expiresAt.toISOString() : null,
        userId: typeof payload.userId === 'string' ? payload.userId : undefined,
        userType: typeof payload.userType === 'string' ? payload.userType : undefined,
        issuedAt: payload.iat ? new Date(payload.iat * 1000).toISOString() : undefined,
        hasRefreshToken: !!refreshToken,
      });
    } catch (err: unknown) {
       
      console.error('Failed to parse token payload', err);
      setTokenInfo({ error: 'Failed to parse token' });
    }
  };

  const testManualRefresh = async (): Promise<void> => {
    if (!refreshToken) {
      setRefreshResult('No refresh token available');
      return;
    }

    try {
      setRefreshResult('Refreshing...');
      const response = await authService.refreshToken(refreshToken);

      if (response && response.success && response.data && response.data.accessToken) {
        setRefreshResult(
          `✅ Refresh successful! New token expires: ${tokenManager.getTokenExpiry(response.data.accessToken).expiresAt?.toISOString()}`
        );
      } else {
        setRefreshResult('❌ Refresh failed - invalid response');
      }
    } catch (err: unknown) {
       
      console.error('Manual refresh failed', err);
      setRefreshResult(`❌ Refresh failed: ${String(err)}`);
    }
  };

  const testAutoRefresh = async (): Promise<void> => {
    try {
      setRefreshResult('Testing auto-refresh...');
      const validToken = await tokenManager.getValidAccessToken();

      if (validToken) {
        const { expiresAt } = tokenManager.getTokenExpiry(validToken);
        setRefreshResult(`✅ Got valid token, expires: ${expiresAt?.toISOString()}`);
      } else {
        setRefreshResult('❌ Failed to get valid token');
      }
    } catch (err: unknown) {
       
      console.error('Auto refresh failed', err);
      setRefreshResult(`❌ Auto-refresh failed: ${String(err)}`);
    }
  };

  return (
    <Card className='m-4 max-w-2xl'>
      <CardHeader>
        <CardTitle>🔧 Token Debug Panel</CardTitle>
        <p className='text-sm text-gray-600'>Debug and test token refresh functionality</p>
      </CardHeader>
      <CardContent className='space-y-4'>
        <div className='flex gap-2'>
          <Button onClick={checkTokenInfo} variant='outline' size='sm'>
            Check Token Info
          </Button>
          <Button onClick={testManualRefresh} variant='outline' size='sm'>
            Test Manual Refresh
          </Button>
          <Button onClick={testAutoRefresh} variant='outline' size='sm'>
            Test Auto Refresh
          </Button>
        </div>

        {tokenInfo && (
          <div className='bg-gray-50 p-3 rounded text-xs'>
            <h4 className='font-semibold mb-2'>Token Information:</h4>
            <pre>{JSON.stringify(tokenInfo, null, 2)}</pre>
          </div>
        )}

        {refreshResult && (
          <div className='bg-blue-50 p-3 rounded text-sm'>
            <h4 className='font-semibold mb-1'>Refresh Result:</h4>
            <p>{refreshResult}</p>
          </div>
        )}

        <div className='text-xs text-gray-500'>
          <p>
            <strong>Current Token:</strong> {token ? `${token.substring(0, 20)}...` : 'None'}
          </p>
          <p>
            <strong>Refresh Token:</strong>{' '}
            {refreshToken ? `${refreshToken.substring(0, 20)}...` : 'None'}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
