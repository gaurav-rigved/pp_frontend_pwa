/**
 * Utility functions for storing and retrieving basic profile details in localStorage
 */

import type { Partner } from '@/modules/partner/features/profile/types/profile';
import { secureStorage } from './secureStorage';

export interface BasicProfileDetails {
  fullName: string;
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  partnerType: string;
  partnerId: string;
  initials: string;
}

const PROFILE_STORAGE_KEY = 'partner_basic_details';

/**
 * Store basic profile details in localStorage with encryption
 */
export function storeBasicProfileDetails(details: BasicProfileDetails): void {
  try {
    secureStorage.setJSON(PROFILE_STORAGE_KEY, details);
  } catch (error) {
    console.error('Failed to store profile details:', error);
  }
}

/**
 * Get basic profile details from localStorage with decryption
 */
export function getBasicProfileDetails(): BasicProfileDetails | null {
  try {
    return secureStorage.getJSON<BasicProfileDetails>(PROFILE_STORAGE_KEY);
  } catch (error) {
    console.error('Failed to retrieve profile details:', error);
    return null;
  }
}

/**
 * Clear basic profile details from localStorage
 */
export function clearBasicProfileDetails(): void {
  try {
    secureStorage.removeItem(PROFILE_STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear profile details:', error);
  }
}

/**
 * Extract basic details from full partner profile data
 */
export function extractBasicDetails(partner: Partner): BasicProfileDetails {
  const fullName = partner?.fullName || '';
  const firstName = partner?.personalDetails?.firstName || '';
  const lastName = partner?.personalDetails?.lastName || '';
  const email = partner?.personalDetails?.email || '';
  const mobile = partner?.personalDetails?.mobile || '';
  const partnerType = partner?.partnerType || 'Individual';
  const partnerId = partner?.partnerId || '';

  // Generate initials from name
  const initials =
    fullName
      .split(' ')
      .map((name: string) => name.charAt(0))
      .join('')
      .toUpperCase()
      .substring(0, 2) || 'P';

  return {
    fullName,
    firstName,
    lastName,
    email,
    mobile,
    partnerType,
    partnerId,
    initials,
  };
}

/**
 * Update profile details when new data is available
 */
export function updateBasicProfileDetails(partner: Partner): void {
  const basicDetails = extractBasicDetails(partner);
  storeBasicProfileDetails(basicDetails);
}
