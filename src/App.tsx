import { Toaster } from '@/components/ui/sonner';

// Integrated App Routes (includes both partner and admin routes)
import AppRoutes from '@/modules/partner/routes/AppRoutes';

export default function App() {
  return (
    <>
      <AppRoutes />
      <Toaster position='top-right' expand={true} richColors={true} closeButton={true} />
    </>
  );
}
