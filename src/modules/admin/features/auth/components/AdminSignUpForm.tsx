import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/useToast';
import { useNavigate, Link } from 'react-router-dom';

interface AdminSignUpData {
  email: string;
  password: string;
  confirmPassword: string;
}

export function AdminSignUpForm() {
  const [data, setData] = useState<AdminSignUpData>({
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState<Partial<AdminSignUpData>>({});
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors: Partial<AdminSignUpData> = {};

    if (!data.email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!data.password) {
      newErrors.password = 'Password is required';
    } else if (data.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!data.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (data.password !== data.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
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
      // For demo purposes, we'll simulate a successful signup
      // In a real application, this would make an API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast.success("Admin account created successfully!", {
        description: "You can now login with your credentials.",
      });
      
      // Redirect to admin login
      navigate('/admin/login');
    } catch (error) {
      toast.error("Signup failed", {
        description: "Please try again later.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: keyof AdminSignUpData) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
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
          <CardTitle className='text-base'>Admin Sign Up</CardTitle>
          <CardDescription className='text-xs'>
            Create your admin account to access the EduFund admin portal.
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
              {errors.email && (
                <p className='text-sm text-red-500'>{errors.email}</p>
              )}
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
              {errors.password && (
                <p className='text-sm text-red-500'>{errors.password}</p>
              )}
            </div>

            {/* Confirm Password Field */}
            <div className='space-y-2'>
              <Label htmlFor='confirmPassword' className='text-sm font-medium'>
                Confirm Password
              </Label>
              <Input
                id='confirmPassword'
                type='password'
                placeholder='Confirm your password'
                value={data.confirmPassword}
                onChange={handleInputChange('confirmPassword')}
                className={errors.confirmPassword ? 'border-red-500' : ''}
                disabled={isLoading}
              />
              {errors.confirmPassword && (
                <p className='text-sm text-red-500'>{errors.confirmPassword}</p>
              )}
            </div>

            {/* Submit Button */}
            <Button
              type='submit'
              className='w-full'
              disabled={isLoading}
            >
              {isLoading ? 'Creating Account...' : 'Create Admin Account'}
            </Button>
          </form>

          {/* Login Link */}
          <div className='mt-4 text-center'>
            <p className='text-sm text-gray-600'>
              Already have an admin account?{' '}
              <Link
                to='/admin/login'
                className='text-blue-600 hover:text-blue-700 font-medium'
              >
                Sign in
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
