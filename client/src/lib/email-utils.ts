/**
 * Email protection utilities to display emails normally while protecting from crawlers
 */

/**
 * Encodes an email address to Base64 for crawler protection
 * @param email - The email address to encode
 * @returns Base64 encoded email string
 */
export function encodeEmail(email: string): string {
  return btoa(email);
}

/**
 * Decodes a Base64 email address
 * @param encodedEmail - The Base64 encoded email string
 * @returns Original email address
 */
export function decodeEmail(encodedEmail: string): string {
  return atob(encodedEmail);
}