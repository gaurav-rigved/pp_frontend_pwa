/**
 * Utility functions for storing and retrieving basic profile details in localStorage
 */

import type { Partner } from '../features/profile/types/profile';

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
 * Store basic profile details in localStorage
 */
export function storeBasicProfileDetails(details: BasicProfileDetails): void {
  try {
    localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(details));
  } catch (error) {
    console.error('Failed to store profile details:', error);
  }
}

/**
 * Get basic profile details from localStorage
 */
export function getBasicProfileDetails(): BasicProfileDetails | null {
  try {
    const stored = localStorage.getItem(PROFILE_STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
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
    localStorage.removeItem(PROFILE_STORAGE_KEY);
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
