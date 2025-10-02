import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '../../../../components/ui/card';
import { Button } from '../../../../components/ui/button';
import { Input } from '../../../../components/ui/input';
import { Label } from '../../../../components/ui/label';
import { Loader2, ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../../../../hooks/useToast';

export default function AdminLogin() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Check admin credentials
      if (formData.email === 'test@gmail.com' && formData.password === 'Pass@123') {
        // Set admin token/session
        localStorage.setItem('admin_token', 'admin_session_token');
        localStorage.setItem('user_role', 'admin');

        toast.success('Admin Login Successful', {
          description: 'Welcome to the Admin Portal',
        });

        // Redirect to admin portal
        navigate('/admin');
      } else {
        toast.error('Invalid Credentials', {
          description: 'Please check your email and password',
        });
      }
    } catch {
      toast.error('Login Failed', {
        description: 'An error occurred during login',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value,
    }));
  };

  return (
    <main
      className='h-screen w-full overflow-hidden'
      style={{
        background: `
          radial-gradient(circle at center, rgba(255,255,255,1) 0%, rgba(255,255,255,0.9) 30%, rgba(255,255,255,0.7) 60%, rgba(255,255,255,0) 100%),
          linear-gradient(135deg, rgba(0, 122, 255, 0.25) 0%, rgba(0, 122, 255, 0) 60%),
          linear-gradient(225deg, rgba(0, 122, 255, 0.25) 0%, rgba(0, 122, 255, 0) 60%),
          linear-gradient(45deg, rgba(0, 122, 255, 0.15) 0%, rgba(0, 122, 255, 0) 70%),
          linear-gradient(-45deg, rgba(0, 122, 255, 0.15) 0%, rgba(0, 122, 255, 0) 70%)
        `,
        backgroundColor: '#f9fbff',
        backgroundBlendMode: 'screen',
      }}
    >
      <div className='flex h-full items-center justify-center px-4'>
        <div className='w-full mx-auto px-3 sm:px-4'>
          <div className='text-center mb-4'>
            <h1 className='text-2xl font-semibold text-[color:var(--ef-primary)]'>edufund</h1>
          </div>

          <Card className='max-w-[530px] mx-auto bg-white'>
            <CardHeader className='p-5 pb-3'>
              <div className='flex items-center gap-2 mb-2'>
                <Button
                  variant='ghost'
                  size='sm'
                  onClick={() => navigate('/login')}
                  className='p-1 h-auto'
                >
                  <ArrowLeft className='w-4 h-4' />
                </Button>
                <CardTitle className='text-base'>Admin Login</CardTitle>
              </div>
              <CardDescription className='text-xs'>Access the EduFund Admin Portal</CardDescription>
            </CardHeader>
            <CardContent className='p-5 pt-3'>
              <form onSubmit={handleSubmit} className='space-y-4'>
                <div className='space-y-2'>
                  <Label htmlFor='email' className='text-xs'>
                    Email <span className='text-destructive'>*</span>
                  </Label>
                  <Input
                    id='email'
                    type='email'
                    placeholder='Enter admin email'
                    value={formData.email}
                    onChange={handleInputChange('email')}
                    className='h-9'
                    required
                    disabled={isLoading}
                  />
                </div>

                <div className='space-y-2'>
                  <Label htmlFor='password' className='text-xs'>
                    Password <span className='text-destructive'>*</span>
                  </Label>
                  <Input
                    id='password'
                    type='password'
                    placeholder='Enter admin password'
                    value={formData.password}
                    onChange={handleInputChange('password')}
                    className='h-9'
                    required
                    disabled={isLoading}
                  />
                </div>

                <Button type='submit' className='w-full mt-4 h-9 text-[13px]' disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className='w-4 h-4 mr-2 animate-spin' />
                      Signing in...
                    </>
                  ) : (
                    'Sign In as Admin'
                  )}
                </Button>

                <div className='text-xs text-muted-foreground pt-2'>
                  <div className='text-center'>Demo Credentials: test@gmail.com / Pass@123</div>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
