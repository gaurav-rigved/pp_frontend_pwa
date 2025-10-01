import AppRoutes from './routes/AppRoutes';
import { Toaster } from '@/components/ui/sonner';

export default function App() {
  return (
    <>
      <AppRoutes />
      <Toaster position='top-right' expand={true} richColors={true} closeButton={true} />
    </>
  );
}
