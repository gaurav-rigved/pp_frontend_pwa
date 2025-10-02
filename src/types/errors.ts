/**
 * Comprehensive error handling types for the EduFund Partner Portal
 */

export interface ApiErrorResponse {
  message: string;
  code?: string;
  details?: Record<string, unknown>;
  timestamp?: string;
  path?: string;
}

export interface ApiError extends Error {
  message: string;
  status?: number;
  code?: string;
  details?: Record<string, unknown>;
  timestamp?: string;
  path?: string;
  raw?: unknown;
  retryAfter?: number; // For rate limiting
  data?: unknown; // For additional error data
}

export const ErrorCodes = {
  // Network errors
  NETWORK_ERROR: 'NETWORK_ERROR',
  TIMEOUT_ERROR: 'TIMEOUT_ERROR',
  CONNECTION_ERROR: 'CONNECTION_ERROR',

  // HTTP status codes
  BAD_REQUEST: 'BAD_REQUEST',
  UNAUTHORIZED: 'UNAUTHORIZED',
  FORBIDDEN: 'FORBIDDEN',
  NOT_FOUND: 'NOT_FOUND',
  METHOD_NOT_ALLOWED: 'METHOD_NOT_ALLOWED',
  CONFLICT: 'CONFLICT',
  UNPROCESSABLE_ENTITY: 'UNPROCESSABLE_ENTITY',
  TOO_MANY_REQUESTS: 'TOO_MANY_REQUESTS',
  INTERNAL_SERVER_ERROR: 'INTERNAL_SERVER_ERROR',
  BAD_GATEWAY: 'BAD_GATEWAY',
  SERVICE_UNAVAILABLE: 'SERVICE_UNAVAILABLE',
  GATEWAY_TIMEOUT: 'GATEWAY_TIMEOUT',

  // Authentication errors
  INVALID_CREDENTIALS: 'INVALID_CREDENTIALS',
  TOKEN_EXPIRED: 'TOKEN_EXPIRED',
  TOKEN_INVALID: 'TOKEN_INVALID',
  ACCOUNT_LOCKED: 'ACCOUNT_LOCKED',
  ACCOUNT_DISABLED: 'ACCOUNT_DISABLED',

  // Validation errors
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  REQUIRED_FIELD: 'REQUIRED_FIELD',
  INVALID_FORMAT: 'INVALID_FORMAT',
  DUPLICATE_ENTRY: 'DUPLICATE_ENTRY',

  // Business logic errors
  INSUFFICIENT_PERMISSIONS: 'INSUFFICIENT_PERMISSIONS',
  RESOURCE_NOT_FOUND: 'RESOURCE_NOT_FOUND',
  OPERATION_NOT_ALLOWED: 'OPERATION_NOT_ALLOWED',
  QUOTA_EXCEEDED: 'QUOTA_EXCEEDED',
  MOBILE_ALREADY_EXISTS: 'MOBILE_ALREADY_EXISTS',
  EMAIL_ALREADY_EXISTS: 'EMAIL_ALREADY_EXISTS',
} as const;

export type ErrorCode = (typeof ErrorCodes)[keyof typeof ErrorCodes];

export interface ErrorMessage {
  title: string;
  message: string;
  action?: string;
  actionUrl?: string;
  severity: 'error' | 'warning' | 'info';
}

export const ERROR_MESSAGES: Record<ErrorCode, ErrorMessage> = {
  // Network errors
  [ErrorCodes.NETWORK_ERROR]: {
    title: 'Connection Error',
    message: 'Unable to connect to the server. Please check your internet connection.',
    action: 'Try Again',
    severity: 'error',
  },
  [ErrorCodes.TIMEOUT_ERROR]: {
    title: 'Request Timeout',
    message: 'The request took too long to complete. Please try again.',
    action: 'Retry',
    severity: 'error',
  },
  [ErrorCodes.CONNECTION_ERROR]: {
    title: 'Connection Failed',
    message: 'Failed to establish connection with the server.',
    action: 'Retry',
    severity: 'error',
  },

  // HTTP status codes
  [ErrorCodes.BAD_REQUEST]: {
    title: 'Invalid Request',
    message: 'The request was invalid. Please check your input and try again.',
    severity: 'error',
  },
  [ErrorCodes.UNAUTHORIZED]: {
    title: 'Unauthorized',
    message: 'You are not authorized to perform this action. Please log in again.',
    action: 'Login',
    severity: 'error',
  },
  [ErrorCodes.FORBIDDEN]: {
    title: 'Access Denied',
    message: 'You do not have permission to access this resource.',
    severity: 'error',
  },
  [ErrorCodes.NOT_FOUND]: {
    title: 'Not Found',
    message: 'The requested resource was not found.',
    severity: 'error',
  },
  [ErrorCodes.METHOD_NOT_ALLOWED]: {
    title: 'Method Not Allowed',
    message: 'This action is not allowed.',
    severity: 'error',
  },
  [ErrorCodes.CONFLICT]: {
    title: 'Conflict',
    message: 'The request conflicts with the current state of the resource.',
    severity: 'error',
  },
  [ErrorCodes.UNPROCESSABLE_ENTITY]: {
    title: 'Validation Error',
    message: 'The request contains invalid data. Please check your input.',
    severity: 'error',
  },
  [ErrorCodes.TOO_MANY_REQUESTS]: {
    title: 'Too Many Requests',
    message: 'You have made too many requests. Please wait a moment and try again.',
    action: 'Wait',
    severity: 'warning',
  },
  [ErrorCodes.INTERNAL_SERVER_ERROR]: {
    title: 'Server Error',
    message: 'Something went wrong on our end. Please try again later.',
    action: 'Retry',
    severity: 'error',
  },
  [ErrorCodes.BAD_GATEWAY]: {
    title: 'Bad Gateway',
    message: 'The server is temporarily unavailable. Please try again later.',
    action: 'Retry',
    severity: 'error',
  },
  [ErrorCodes.SERVICE_UNAVAILABLE]: {
    title: 'Service Unavailable',
    message: 'The service is temporarily unavailable. Please try again later.',
    action: 'Retry',
    severity: 'error',
  },
  [ErrorCodes.GATEWAY_TIMEOUT]: {
    title: 'Gateway Timeout',
    message: 'The request timed out. Please try again.',
    action: 'Retry',
    severity: 'error',
  },

  // Authentication errors
  [ErrorCodes.INVALID_CREDENTIALS]: {
    title: 'Invalid Credentials',
    message: 'The provided credentials are incorrect. Please try again.',
    severity: 'error',
  },
  [ErrorCodes.TOKEN_EXPIRED]: {
    title: 'Session Expired',
    message: 'Your session has expired. Please log in again.',
    action: 'Login',
    severity: 'error',
  },
  [ErrorCodes.TOKEN_INVALID]: {
    title: 'Invalid Session',
    message: 'Your session is invalid. Please log in again.',
    action: 'Login',
    severity: 'error',
  },
  [ErrorCodes.ACCOUNT_LOCKED]: {
    title: 'Account Locked',
    message: 'Your account has been locked. Please contact support.',
    severity: 'error',
  },
  [ErrorCodes.ACCOUNT_DISABLED]: {
    title: 'Account Disabled',
    message: 'Your account has been disabled. Please contact support.',
    severity: 'error',
  },

  // Validation errors
  [ErrorCodes.VALIDATION_ERROR]: {
    title: 'Validation Error',
    message: 'Please check your input and try again.',
    severity: 'error',
  },
  [ErrorCodes.REQUIRED_FIELD]: {
    title: 'Required Field',
    message: 'This field is required.',
    severity: 'error',
  },
  [ErrorCodes.INVALID_FORMAT]: {
    title: 'Invalid Format',
    message: 'Please enter a valid format.',
    severity: 'error',
  },
  [ErrorCodes.DUPLICATE_ENTRY]: {
    title: 'Duplicate Entry',
    message: 'This entry already exists.',
    severity: 'error',
  },

  // Business logic errors
  [ErrorCodes.INSUFFICIENT_PERMISSIONS]: {
    title: 'Insufficient Permissions',
    message: 'You do not have sufficient permissions for this action.',
    severity: 'error',
  },
  [ErrorCodes.RESOURCE_NOT_FOUND]: {
    title: 'Resource Not Found',
    message: 'The requested resource was not found.',
    severity: 'error',
  },
  [ErrorCodes.OPERATION_NOT_ALLOWED]: {
    title: 'Operation Not Allowed',
    message: 'This operation is not allowed.',
    severity: 'error',
  },
  [ErrorCodes.QUOTA_EXCEEDED]: {
    title: 'Quota Exceeded',
    message: 'You have exceeded your quota. Please try again later.',
    severity: 'warning',
  },
  [ErrorCodes.MOBILE_ALREADY_EXISTS]: {
    title: 'Mobile Number Already Exists',
    message: 'A partner with this mobile number is already registered.',
    action: 'Try Login',
    actionUrl: '/login',
    severity: 'error',
  },
  [ErrorCodes.EMAIL_ALREADY_EXISTS]: {
    title: 'Email Already Exists',
    message: 'A partner with this email is already registered.',
    action: 'Try Login',
    actionUrl: '/login',
    severity: 'error',
  },
};

export function getErrorCodeFromStatus(status: number): ErrorCode {
  switch (status) {
    case 400:
      return ErrorCodes.BAD_REQUEST;
    case 401:
      return ErrorCodes.UNAUTHORIZED;
    case 403:
      return ErrorCodes.FORBIDDEN;
    case 404:
      return ErrorCodes.NOT_FOUND;
    case 405:
      return ErrorCodes.METHOD_NOT_ALLOWED;
    case 409:
      return ErrorCodes.CONFLICT;
    case 422:
      return ErrorCodes.UNPROCESSABLE_ENTITY;
    case 429:
      return ErrorCodes.TOO_MANY_REQUESTS;
    case 500:
      return ErrorCodes.INTERNAL_SERVER_ERROR;
    case 502:
      return ErrorCodes.BAD_GATEWAY;
    case 503:
      return ErrorCodes.SERVICE_UNAVAILABLE;
    case 504:
      return ErrorCodes.GATEWAY_TIMEOUT;
    default:
      return ErrorCodes.INTERNAL_SERVER_ERROR;
  }
}
