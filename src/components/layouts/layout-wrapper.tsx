import AppLayout from "@/components/layouts/sidebar";
import { Outlet } from "react-router-dom";

export default function LayoutWrapper() {
  return (
    <AppLayout>
      <Outlet />
    </AppLayout>
  );
}