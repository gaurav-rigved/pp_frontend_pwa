import { toast } from "sonner";

export interface ToastOptions {
  title?: string;
  description?: string;
  severity?: 'error' | 'warning' | 'info' | 'success';
  action?: string;
  duration?: number;
}

export const useToast = () => {
  const showToast = (message: string, options: ToastOptions = {}) => {
    const {
      title,
      description,
      severity = 'info',
      action,
      duration = 5000,
    } = options;

    const toastMessage = title ? `${title}: ${message}` : message;
    const toastDescription = description || '';

    switch (severity) {
      case 'error':
        toast.error(toastMessage, {
          description: toastDescription,
          duration,
          action: action ? {
            label: action,
            onClick: () => {
              // Handle action click if needed
            },
          } : undefined,
        });
        break;
      case 'warning':
        toast.warning(toastMessage, {
          description: toastDescription,
          duration,
          action: action ? {
            label: action,
            onClick: () => {
              // Handle action click if needed
            },
          } : undefined,
        });
        break;
      case 'success':
        toast.success(toastMessage, {
          description: toastDescription,
          duration,
        });
        break;
      case 'info':
      default:
        toast.info(toastMessage, {
          description: toastDescription,
          duration,
        });
        break;
    }
  };

  return {
    showToast,
    toast: {
      success: (message: string, options?: Omit<ToastOptions, 'severity'>) =>
        showToast(message, { ...options, severity: 'success' }),
      error: (message: string, options?: Omit<ToastOptions, 'severity'>) =>
        showToast(message, { ...options, severity: 'error' }),
      warning: (message: string, options?: Omit<ToastOptions, 'severity'>) =>
        showToast(message, { ...options, severity: 'warning' }),
      info: (message: string, options?: Omit<ToastOptions, 'severity'>) =>
        showToast(message, { ...options, severity: 'info' }),
    },
  };
};

export default useToast;
