import AppRoutes from './routes/AppRoutes';
import { Toaster } from '@/components/ui/sonner';
import { AuthProvider } from './features/auth';

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
      <Toaster position='top-right' expand={true} richColors={true} closeButton={true} />
    </AuthProvider>
  );
}
