import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';

// Partner Portal Routes
import PartnerAppRoutes from '@/pp_partner/routes/AppRoutes';

// Admin Portal Routes
import AdminAppRoutes from '@/pp_admin/routes/AppRoutes';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Admin Portal Routes - protected by AdminGuard component */}
        <Route path='/admin/*' element={<AdminAppRoutes />} />

        {/* Partner Portal Routes (default) */}
        <Route
          path='/*'
          element={
            <>
              <PartnerAppRoutes />
              <Toaster position='top-right' expand={true} richColors={true} closeButton={true} />
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
