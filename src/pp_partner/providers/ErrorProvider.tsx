import { useEffect } from 'react';
import { errorHandler } from '../utils/errorHandler';
import { useToast } from '../../hooks/useToast';

interface ErrorProviderProps {
  children: React.ReactNode;
}

export default function ErrorProvider({ children }: ErrorProviderProps) {
  const { showToast } = useToast();

  useEffect(() => {
    // Initialize the error handler with toast functionality
    errorHandler.setToastHandler(showToast);
  }, [showToast]);

  return <>{children}</>;
}
