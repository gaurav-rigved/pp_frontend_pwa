/**
 * Migration utility to transition from unencrypted to encrypted localStorage
 */

import { secureStorage } from './secureStorage';

interface MigrationItem {
  key: string;
  description: string;
}

// List of localStorage keys that need to be migrated
const MIGRATION_ITEMS: MigrationItem[] = [
  { key: 'partner_basic_details', description: 'Partner profile details' },
  { key: 'sidebar-mf-open', description: 'Mutual funds sidebar state' },
  { key: 'sidebar-el-open', description: 'Education loan sidebar state' },
  { key: 'auth', description: 'Authentication token' },
];

const MIGRATION_COMPLETED_KEY = 'storage_migration_completed';

/**
 * Check if migration has already been completed
 */
function isMigrationCompleted(): boolean {
  return localStorage.getItem(MIGRATION_COMPLETED_KEY) === 'true';
}

/**
 * Mark migration as completed
 */
function markMigrationCompleted(): void {
  localStorage.setItem(MIGRATION_COMPLETED_KEY, 'true');
}

/**
 * Migrate a single item from unencrypted to encrypted storage
 */
function migrateItem(key: string): boolean {
  try {
    const unencryptedValue = localStorage.getItem(key);

    if (unencryptedValue !== null) {
      // Store in encrypted format
      secureStorage.setItem(key, unencryptedValue);

      // Remove unencrypted version
      localStorage.removeItem(key);

      console.log(`✅ Migrated '${key}' to encrypted storage`);
      return true;
    }

    return false;
  } catch (error) {
    console.error(`❌ Failed to migrate '${key}':`, error);
    return false;
  }
}

/**
 * Perform complete migration from unencrypted to encrypted storage
 */
export function performStorageMigration(): void {
  // Skip if already migrated
  if (isMigrationCompleted()) {
    console.log('🔒 Storage encryption already active');
    return;
  }

  console.log('🔄 Starting localStorage encryption migration...');

  let migratedCount = 0;
  let totalItems = 0;

  for (const item of MIGRATION_ITEMS) {
    totalItems++;
    if (migrateItem(item.key)) {
      migratedCount++;
    }
  }

  // Mark migration as completed
  markMigrationCompleted();

  console.log(
    `✅ Migration completed: ${migratedCount}/${totalItems} items migrated to encrypted storage`
  );

  if (migratedCount > 0) {
    console.log('🔒 localStorage data is now encrypted for enhanced security');
  }
}

/**
 * Initialize encryption migration on app startup
 */
export function initializeStorageEncryption(): void {
  try {
    // Perform migration if needed
    performStorageMigration();

    // Initialize secure storage
    console.log('🔐 Secure storage initialized');
  } catch (error) {
    console.error('Failed to initialize storage encryption:', error);
  }
}
