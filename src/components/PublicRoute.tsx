import { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuthStore } from "@/store/useAuthStore";

interface PublicRouteProps {
  children: ReactNode;
}

export default function PublicRoute({ children }: PublicRouteProps) {
  const { token } = useAuthStore();

  // If already authenticated, redirect to home
  if (token) {
    return <Navigate to="/" replace />;
  }

  // If not authenticated, render the public content
  return <>{children}</>;
}
