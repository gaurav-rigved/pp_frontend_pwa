/**
 * Phone number utilities for the EduFund Partner Portal
 */

/**
 * Format mobile number with country code
 * @param mobile - 10-digit mobile number
 * @param countryCode - Country code (default: +91)
 * @returns Formatted mobile number with country code
 */
export function formatMobileWithCountryCode(mobile: string, countryCode: string = '+91'): string {
  // Remove any non-digit characters
  const cleanMobile = mobile.replace(/\D/g, '');
  
  // Ensure it's a 10-digit number
  if (cleanMobile.length !== 10) {
    throw new Error('Mobile number must be exactly 10 digits');
  }
  
  return `${countryCode}${cleanMobile}`;
}

/**
 * Extract mobile number from formatted number with country code
 * @param formattedMobile - Mobile number with country code (e.g., +919876543210)
 * @returns 10-digit mobile number
 */
export function extractMobileNumber(formattedMobile: string): string {
  // Remove country code and non-digit characters
  const cleanMobile = formattedMobile.replace(/^\+\d{1,3}/, '').replace(/\D/g, '');
  
  if (cleanMobile.length !== 10) {
    throw new Error('Invalid mobile number format');
  }
  
  return cleanMobile;
}

/**
 * Validate mobile number format
 * @param mobile - Mobile number to validate
 * @returns True if valid, false otherwise
 */
export function isValidMobileNumber(mobile: string): boolean {
  const cleanMobile = mobile.replace(/\D/g, '');
  return cleanMobile.length === 10 && /^[6-9]\d{9}$/.test(cleanMobile);
}

/**
 * Format mobile number for display
 * @param mobile - 10-digit mobile number
 * @returns Formatted mobile number (e.g., +91 98765 43210)
 */
export function formatMobileForDisplay(mobile: string): string {
  const cleanMobile = mobile.replace(/\D/g, '');
  
  if (cleanMobile.length !== 10) {
    return mobile;
  }
  
  return `+91 ${cleanMobile.slice(0, 5)} ${cleanMobile.slice(5)}`;
}
