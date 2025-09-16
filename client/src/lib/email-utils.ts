/**
 * Email encryption utilities to protect email addresses from crawlers
 */

/**
 * Encrypts an email address by replacing @ and . characters
 * @param email - The email address to encrypt
 * @returns Encrypted email string
 */
export function encryptEmail(email: string): string {
  return email
    .replace('@', '[at]')
    .replace(/\./g, '[dot]');
}

/**
 * Decrypts an email address by restoring @ and . characters
 * @param encryptedEmail - The encrypted email string
 * @returns Original email address
 */
export function decryptEmail(encryptedEmail: string): string {
  return encryptedEmail
    .replace('[at]', '@')
    .replace(/\[dot\]/g, '.');
}