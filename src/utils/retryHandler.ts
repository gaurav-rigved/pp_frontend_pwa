import { ApiError } from '@/types/errors';
import { errorHandler } from './errorHandler';

export interface RetryOptions {
  maxRetries?: number;
  baseDelay?: number;
  maxDelay?: number;
  retryCondition?: (error: ApiError) => boolean;
}

export class RetryHandler {
  private static instance: RetryHandler;

  private constructor() {}

  public static getInstance(): RetryHandler {
    if (!RetryHandler.instance) {
      RetryHandler.instance = new RetryHandler();
    }
    return RetryHandler.instance;
  }

  /**
   * Retry a function with exponential backoff
   */
  public async retry<T>(
    fn: () => Promise<T>,
    options: RetryOptions = {}
  ): Promise<T> {
    const {
      maxRetries = 3,
      baseDelay = 1000,
      maxDelay = 10000,
      retryCondition = (error) => errorHandler.isRetryableError(error),
    } = options;

    let lastError: ApiError;

    for (let attempt = 1; attempt <= maxRetries + 1; attempt++) {
      try {
        return await fn();
      } catch (error) {
        lastError = error as ApiError;

        // Don't retry if it's the last attempt or error is not retryable
        if (attempt === maxRetries + 1 || !retryCondition(lastError)) {
          throw lastError;
        }

        // Calculate delay with exponential backoff
        const delay = Math.min(
          baseDelay * Math.pow(2, attempt - 1),
          maxDelay
        );

        console.log(`Retry attempt ${attempt}/${maxRetries} after ${delay}ms`);
        
        // Wait before retrying
        await this.delay(delay);
      }
    }

    throw lastError!;
  }

  /**
   * Retry with custom retry logic
   */
  public async retryWithCustomLogic<T>(
    fn: () => Promise<T>,
    retryFn: (error: ApiError, attempt: number) => Promise<boolean>
  ): Promise<T> {
    let attempt = 1;
    let lastError: ApiError;

    while (true) {
      try {
        return await fn();
      } catch (error) {
        lastError = error as ApiError;
        
        const shouldRetry = await retryFn(lastError, attempt);
        
        if (!shouldRetry) {
          throw lastError;
        }

        attempt++;
      }
    }
  }

  /**
   * Delay execution
   */
  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Create a retry wrapper for API calls
   */
  public createRetryWrapper<T extends (...args: any[]) => Promise<any>>(
    fn: T,
    options: RetryOptions = {}
  ): T {
    return (async (...args: Parameters<T>) => {
      return this.retry(() => fn(...args), options);
    }) as T;
  }
}

// Export singleton instance
export const retryHandler = RetryHandler.getInstance();
