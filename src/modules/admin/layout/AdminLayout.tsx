import { Outlet } from 'react-router-dom';
import { AdminAppSidebar } from '@/components/layouts/admin-sidebar';

export function AdminLayout() {
  return (
    <AdminAppSidebar>
      <Outlet />
    </AdminAppSidebar>
  );
}

export default AdminLayout;
