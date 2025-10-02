/**
 * Secure storage utility with AES encryption for localStorage
 */

import CryptoJS from 'crypto-js';

// Generate a session-specific encryption key
let encryptionKey: string | null = null;

/**
 * Initialize encryption key based on session data
 */
export function initializeEncryption(): void {
  if (!encryptionKey) {
    // Generate a unique key for this session
    // In production, this could be derived from user-specific data
    const sessionData = {
      timestamp: Date.now(),
      userAgent: navigator.userAgent,
      origin: window.location.origin,
    };

    encryptionKey = CryptoJS.SHA256(JSON.stringify(sessionData)).toString();
  }
}

/**
 * Encrypt data before storing
 */
function encrypt(data: string): string {
  if (!encryptionKey) {
    initializeEncryption();
  }

  try {
    const encrypted = CryptoJS.AES.encrypt(data, encryptionKey!).toString();
    return encrypted;
  } catch (error) {
    console.error('Encryption failed:', error);
    throw new Error('Failed to encrypt data');
  }
}

/**
 * Decrypt data after retrieving
 */
function decrypt(encryptedData: string): string {
  if (!encryptionKey) {
    initializeEncryption();
  }

  try {
    const decrypted = CryptoJS.AES.decrypt(encryptedData, encryptionKey!);
    const originalData = decrypted.toString(CryptoJS.enc.Utf8);

    if (!originalData) {
      throw new Error('Failed to decrypt data - invalid key or corrupted data');
    }

    return originalData;
  } catch (error) {
    console.error('Decryption failed:', error);
    throw new Error('Failed to decrypt data');
  }
}

/**
 * Secure localStorage wrapper
 */
export const secureStorage = {
  /**
   * Store encrypted data in localStorage
   */
  setItem: (key: string, value: string): void => {
    try {
      const encryptedValue = encrypt(value);
      localStorage.setItem(key, encryptedValue);
    } catch (error) {
      console.error(`Failed to securely store item '${key}':`, error);
      // Fallback to regular storage in development
      if (import.meta.env.DEV) {
        localStorage.setItem(key, value);
      } else {
        throw error;
      }
    }
  },

  /**
   * Retrieve and decrypt data from localStorage
   */
  getItem: (key: string): string | null => {
    try {
      const encryptedValue = localStorage.getItem(key);
      if (!encryptedValue) {
        return null;
      }

      return decrypt(encryptedValue);
    } catch (error) {
      console.error(`Failed to securely retrieve item '${key}':`, error);

      // Try fallback to regular storage in development
      if (import.meta.env.DEV) {
        return localStorage.getItem(key);
      }

      // Clear corrupted data
      localStorage.removeItem(key);
      return null;
    }
  },

  /**
   * Remove item from localStorage
   */
  removeItem: (key: string): void => {
    localStorage.removeItem(key);
  },

  /**
   * Clear all localStorage data
   */
  clear: (): void => {
    localStorage.clear();
  },

  /**
   * Store JSON object securely
   */
  setJSON: <T>(key: string, value: T): void => {
    const jsonString = JSON.stringify(value);
    secureStorage.setItem(key, jsonString);
  },

  /**
   * Retrieve and parse JSON object securely
   */
  getJSON: <T>(key: string): T | null => {
    try {
      const jsonString = secureStorage.getItem(key);
      if (!jsonString) {
        return null;
      }

      return JSON.parse(jsonString) as T;
    } catch (error) {
      console.error(`Failed to parse JSON for key '${key}':`, error);
      secureStorage.removeItem(key);
      return null;
    }
  },
};

/**
 * Initialize encryption on module load
 */
initializeEncryption();
