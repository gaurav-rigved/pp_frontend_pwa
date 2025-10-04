import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/useToast';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '@/store/useAuthStore';
import { adminAuthService } from '../services/adminAuth.service';

interface AdminLoginData {
  email: string;
  password: string;
}

export function AdminLoginForm() {
  const [data, setData] = useState<AdminLoginData>({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState<Partial<AdminLoginData>>({});
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();
  const { setToken } = useAuthStore();

  const validateForm = () => {
    const newErrors: Partial<AdminLoginData> = {};

    if (!data.email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!data.password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      // Call the admin login API
      const response = await adminAuthService.login(data.email, data.password);

      if (response.success && response.data) {
        // Set the access token in the auth store
        setToken(response.data.accessToken);

        // Store the refresh token in localStorage for token refresh
        localStorage.setItem('admin_refresh_token', response.data.refreshToken);

        toast.success('Admin login successful!', {
          description: `Welcome back, ${response.data.user.fullName}!`,
        });

        // Redirect to admin loans dashboard
        navigate('/admin/loans/dashboard');
      } else {
        toast.error('Invalid credentials', {
          description: response.message || 'Please check your email and password.',
        });
      }
    } catch (error) {
      // Handle error - extract message from ApiError
      let errorMessage = 'Please try again later.';
      if (error && typeof error === 'object' && 'message' in error) {
        errorMessage = (error as { message: string }).message;
      }

      toast.error('Login failed', {
        description: errorMessage,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange =
    (field: keyof AdminLoginData) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setData(prev => ({ ...prev, [field]: e.target.value }));
      // Clear error when user starts typing
      if (errors[field]) {
        setErrors(prev => ({ ...prev, [field]: undefined }));
      }
    };

  return (
    <div className='w-full mx-auto px-3 sm:px-4'>
      <div className='text-center mb-4'>
        <h1 className='text-2xl font-semibold text-[color:var(--ef-primary)]'>edufund</h1>
        <p className='text-sm text-gray-600 mt-1'>Admin Portal</p>
      </div>

      <Card className='max-w-[530px] mx-auto bg-white'>
        <CardHeader className='p-5 pb-3'>
          <CardTitle className='text-base'>Admin Sign In</CardTitle>
          <CardDescription className='text-xs'>
            Access the EduFund admin portal with your credentials.
          </CardDescription>
        </CardHeader>
        <CardContent className='p-5 pt-3'>
          <form onSubmit={handleSubmit} className='space-y-4'>
            {/* Email Field */}
            <div className='space-y-2'>
              <Label htmlFor='email' className='text-sm font-medium'>
                Email address
              </Label>
              <Input
                id='email'
                type='email'
                placeholder='Enter your email address'
                value={data.email}
                onChange={handleInputChange('email')}
                className={errors.email ? 'border-red-500' : ''}
                disabled={isLoading}
              />
              {errors.email && <p className='text-sm text-red-500'>{errors.email}</p>}
            </div>

            {/* Password Field */}
            <div className='space-y-2'>
              <Label htmlFor='password' className='text-sm font-medium'>
                Password
              </Label>
              <Input
                id='password'
                type='password'
                placeholder='Enter your password'
                value={data.password}
                onChange={handleInputChange('password')}
                className={errors.password ? 'border-red-500' : ''}
                disabled={isLoading}
              />
              {errors.password && <p className='text-sm text-red-500'>{errors.password}</p>}
            </div>

            {/* Submit Button */}
            <Button type='submit' className='w-full' disabled={isLoading}>
              {isLoading ? 'Signing In...' : 'Sign In'}
            </Button>
          </form>

          {/* Signup Link */}
          {/* <div className='mt-4 text-center'>
            <p className='text-sm text-gray-600'>
              Don't have an admin account?{' '}
              <Link
                to='/admin/signup'
                className='text-blue-600 hover:text-blue-700 font-medium'
              >
                Sign up
              </Link>
            </p>
          </div> */}

          {/* Partner Login Link */}
          <div className='mt-2 text-center'>
            <p className='text-sm text-gray-600'>
              Are you a partner?{' '}
              <Link to='/login' className='text-blue-600 hover:text-blue-700 font-medium'>
                Partner Login
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
