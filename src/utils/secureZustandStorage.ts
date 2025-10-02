/**
 * Secure Zustand storage adapter using encrypted localStorage
 */

import { PersistStorage, StorageValue } from 'zustand/middleware';
import { secureStorage } from './secureStorage';

export const createSecureJSONStorage = <T>(): PersistStorage<T> => ({
  getItem: (name: string): StorageValue<T> | null => {
    try {
      const value = secureStorage.getItem(name);
      return value ? JSON.parse(value) : null;
    } catch (error) {
      console.error(`Failed to get encrypted item '${name}':`, error);
      return null;
    }
  },

  setItem: (name: string, value: StorageValue<T>): void => {
    try {
      secureStorage.setItem(name, JSON.stringify(value));
    } catch (error) {
      console.error(`Failed to set encrypted item '${name}':`, error);
      // In case of encryption failure, we don't want to store unencrypted sensitive data
      throw error;
    }
  },

  removeItem: (name: string): void => {
    try {
      secureStorage.removeItem(name);
    } catch (error) {
      console.error(`Failed to remove encrypted item '${name}':`, error);
    }
  },
});
