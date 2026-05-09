/**
 * Strips HTML tags and dangerous characters to prevent XSS when rendering
 * user-supplied or CMS-managed content as plain text.
 * This is a defense-in-depth measure on top of React's default escaping.
 */
export function sanitizeText(input: string): string {
  return input
    .replace(/<[^>]*>/g, '') // strip HTML tags
    .replace(/javascript:/gi, '') // neutralise JS protocol
    .replace(/on\w+\s*=/gi, '') // strip inline event handlers
    .trim();
}

/**
 * Validates an email address format.
 */
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Validates a US phone number (accepts common formats or empty string).
 */
export function isValidPhone(phone: string): boolean {
  if (!phone) return true; // phone is optional
  return /^[\d\s\-().+]{7,20}$/.test(phone);
}
