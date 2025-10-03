import { AxiosError } from 'axios';
import {
  ApiError,
  ErrorCodes,
  ErrorCode,
  ERROR_MESSAGES,
  getErrorCodeFromStatus,
} from '../types/errors';

/**
 * Centralized error handler for the EduFund Partner Portal
 */

export interface ErrorHandlerOptions {
  showToast?: boolean;
  logError?: boolean;
  redirectOnAuthError?: boolean;
}

export class ErrorHandler {
  private static instance: ErrorHandler;
  private toast?: (message: string, options?: Record<string, unknown>) => void;

  private constructor() {}

  public static getInstance(): ErrorHandler {
    if (!ErrorHandler.instance) {
      ErrorHandler.instance = new ErrorHandler();
    }
    return ErrorHandler.instance;
  }

  public setToastHandler(
    toastHandler: (message: string, options?: Record<string, unknown>) => void
  ) {
    this.toast = toastHandler;
  }

  /**
   * Handle API errors with comprehensive error mapping
   */
  public handleApiError(error: unknown, options: ErrorHandlerOptions = {}): ApiError {
    const { showToast = true, logError = true, redirectOnAuthError = true } = options;

    let apiError: ApiError;

    if (this.isAxiosError(error)) {
      apiError = this.handleAxiosError(error);
    } else if (error instanceof Error) {
      apiError = this.handleGenericError(error);
    } else {
      apiError = this.handleUnknownError(error);
    }

    // Log error if enabled
    if (logError) {
      this.logError(apiError);
    }

    // Show toast notification if enabled and toast handler is available
    if (showToast && this.toast) {
      this.showErrorToast(apiError);
    }

    // Handle authentication errors
    if (this.isAuthError(apiError) && redirectOnAuthError) {
      this.handleAuthError();
    }

    return apiError;
  }

  /**
   * Check if error is an Axios error
   */
  private isAxiosError(error: unknown): error is AxiosError {
    return error instanceof Error && 'isAxiosError' in error;
  }

  /**
   * Handle Axios-specific errors
   */
  private handleAxiosError(error: AxiosError): ApiError {
    const status = error.response?.status;
    const responseData = error.response?.data as Record<string, unknown>;

    // Determine error code based on status or response data
    let errorCode: ErrorCode;

    // Check for specific error codes in response data first
    if (responseData?.code === 'MOBILE_ALREADY_EXISTS') {
      errorCode = ErrorCodes.MOBILE_ALREADY_EXISTS;
    } else if (responseData?.code === 'EMAIL_ALREADY_EXISTS') {
      errorCode = ErrorCodes.EMAIL_ALREADY_EXISTS;
    } else if (status) {
      errorCode = getErrorCodeFromStatus(status);
    } else if (error.code === 'ECONNABORTED') {
      errorCode = ErrorCodes.TIMEOUT_ERROR;
    } else if (error.code === 'ERR_NETWORK') {
      errorCode = ErrorCodes.NETWORK_ERROR;
    } else {
      errorCode = ErrorCodes.CONNECTION_ERROR;
    }

    // Extract message from response or use default
    const message = this.extractErrorMessage(responseData, error.message);

    // Create normalized error
    const apiError: ApiError = {
      name: 'ApiError',
      message,
      status,
      code: errorCode,
      details: responseData?.details as Record<string, unknown> | undefined,
      data: responseData?.data, // Preserve the data field for auth responses
      timestamp: new Date().toISOString(),
      path: error.config?.url,
      raw: error,
    };

    return apiError;
  }

  /**
   * Handle generic JavaScript errors
   */
  private handleGenericError(error: Error): ApiError {
    return {
      name: 'ApiError',
      message: error.message,
      code: ErrorCodes.INTERNAL_SERVER_ERROR,
      timestamp: new Date().toISOString(),
      raw: error,
    };
  }

  /**
   * Handle unknown errors
   */
  private handleUnknownError(error: unknown): ApiError {
    const message = typeof error === 'string' ? error : 'An unknown error occurred';
    return {
      name: 'ApiError',
      message,
      code: ErrorCodes.INTERNAL_SERVER_ERROR,
      timestamp: new Date().toISOString(),
      raw: error,
    };
  }

  /**
   * Extract error message from API response
   */
  private extractErrorMessage(
    responseData: Record<string, unknown>,
    fallbackMessage: string
  ): string {
    if (responseData?.message && typeof responseData.message === 'string') {
      return responseData.message;
    }
    if (responseData?.error && typeof responseData.error === 'string') {
      return responseData.error;
    }
    if (responseData?.detail && typeof responseData.detail === 'string') {
      return responseData.detail;
    }
    return fallbackMessage;
  }

  /**
   * Check if error is authentication-related
   */
  private isAuthError(error: ApiError): boolean {
    const authErrorCodes: ErrorCode[] = [
      ErrorCodes.UNAUTHORIZED,
      ErrorCodes.TOKEN_EXPIRED,
      ErrorCodes.TOKEN_INVALID,
      ErrorCodes.ACCOUNT_LOCKED,
      ErrorCodes.ACCOUNT_DISABLED,
    ];
    return error.code ? authErrorCodes.includes(error.code as ErrorCode) : false;
  }

  /**
   * Handle authentication errors (logout, redirect, etc.)
   */
  private handleAuthError(): void {
    // Import here to avoid circular dependencies
    import('../store/useAuthStore').then(({ useAuthStore }) => {
      const { logout } = useAuthStore.getState();
      logout();

      // Only redirect if we're not already on a public page
      if (typeof window !== 'undefined' && !window.location.pathname.includes('/login') && !window.location.pathname.includes('/signup')) {
        window.location.href = '/login';
      }
    });
  }

  /**
   * Show error toast notification
   */
  private showErrorToast(error: ApiError): void {
    if (!this.toast) return;

    const errorMessage = ERROR_MESSAGES[error.code as ErrorCode];

    if (errorMessage) {
      this.toast(errorMessage.message, {
        title: errorMessage.title,
        severity: errorMessage.severity,
        action: errorMessage.action,
        actionUrl: errorMessage.actionUrl,
      });
    } else {
      this.toast(error.message, {
        title: 'Error',
        severity: 'error',
      });
    }
  }

  /**
   * Log error for debugging
   */
  private logError(error: ApiError): void {
    console.group('🚨 API Error');
    console.error('Message:', error.message);
    console.error('Code:', error.code);
    console.error('Status:', error.status);
    console.error('Timestamp:', error.timestamp);
    console.error('Path:', error.path);
    console.error('Details:', error.details);
    console.error('Raw Error:', error.raw);
    console.groupEnd();
  }

  /**
   * Create a user-friendly error message
   */
  public getUserFriendlyMessage(error: ApiError): string {
    const errorMessage = ERROR_MESSAGES[error.code as ErrorCode];
    return errorMessage ? errorMessage.message : error.message;
  }

  /**
   * Check if error is retryable
   */
  public isRetryableError(error: ApiError): boolean {
    const retryableCodes: ErrorCode[] = [
      ErrorCodes.NETWORK_ERROR,
      ErrorCodes.TIMEOUT_ERROR,
      ErrorCodes.CONNECTION_ERROR,
      ErrorCodes.INTERNAL_SERVER_ERROR,
      ErrorCodes.BAD_GATEWAY,
      ErrorCodes.SERVICE_UNAVAILABLE,
      ErrorCodes.GATEWAY_TIMEOUT,
    ];

    return error.code ? retryableCodes.includes(error.code as ErrorCode) : false;
  }

  /**
   * Get retry delay for retryable errors
   */
  public getRetryDelay(_error: ApiError, attempt: number): number {
    if (!this.isRetryableError(_error)) return 0;

    // Exponential backoff: 1s, 2s, 4s, 8s, 16s
    return Math.min(1000 * Math.pow(2, attempt - 1), 16000);
  }
}

// Export singleton instance
export const errorHandler = ErrorHandler.getInstance();
