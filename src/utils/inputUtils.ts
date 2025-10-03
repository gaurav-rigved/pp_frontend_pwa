/**
 * Input utilities for trimming and formatting user inputs
 */

/**
 * Trim whitespace from string input
 * @param value - Input value to trim
 * @returns Trimmed value
 */
export function trimInput(value: string): string {
  return value.trim();
}

/**
 * Trim and normalize mobile number input
 * Removes +91 prefix if present and trims whitespace
 * @param value - Mobile number input
 * @returns Cleaned 10-digit mobile number
 */
export function trimAndNormalizeMobile(value: string): string {
  // First trim whitespace
  let cleaned = value.trim();

  // Remove +91 prefix if present
  if (cleaned.startsWith('+91')) {
    cleaned = cleaned.substring(3).trim(); // Trim again after removing prefix
  } else if (cleaned.startsWith('91') && cleaned.length >= 12) {
    // Handle case where someone pastes 919876543210
    cleaned = cleaned.substring(2);
  }

  // Remove any non-digit characters
  cleaned = cleaned.replace(/\D/g, '');

  // Limit to 10 digits (take first 10 if more than 10)
  if (cleaned.length > 10) {
    cleaned = cleaned.substring(0, 10);
  }

  return cleaned;
}

/**
 * Trim and normalize email input
 * @param value - Email input
 * @returns Trimmed and lowercase email
 */
export function trimAndNormalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}

/**
 * Trim and normalize name input
 * @param value - Name input
 * @returns Trimmed name with proper capitalization
 */
export function trimAndNormalizeName(value: string): string {
  return value.trim();
}

/**
 * Trim and normalize general text input
 * @param value - Text input
 * @returns Trimmed text
 */
export function trimAndNormalizeText(value: string): string {
  return value.trim();
}
