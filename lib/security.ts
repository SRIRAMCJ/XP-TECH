/**
 * Security & Sanitization Utilities for XP-Tech
 */

// Strips out potential script tags, javascript: pseudo-protocols, and malicious HTML strings
export function sanitizeString(input: string): string {
  if (!input || typeof input !== 'string') return '';
  return input
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/javascript:/gi, '')
    .replace(/onload=/gi, '')
    .replace(/onerror=/gi, '')
    .replace(/onclick=/gi, '')
    .trim();
}

// Deep sanitize an object recursively
export function sanitizeObject<T>(obj: T): T {
  if (typeof obj === 'string') {
    return sanitizeString(obj) as unknown as T;
  }
  if (Array.isArray(obj)) {
    return obj.map((item) => sanitizeObject(item)) as unknown as T;
  }
  if (obj && typeof obj === 'object') {
    const cleaned: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(obj)) {
      cleaned[key] = sanitizeObject(value);
    }
    return cleaned as T;
  }
  return obj;
}

// Check honeypot field
export function validateHoneypot(honeypotField?: string): boolean {
  return !honeypotField || honeypotField.length === 0;
}

// Enterprise Admin Authentication Validator
export function validateAdminAuth(req: Request): boolean {
  const customHeader = req.headers.get('x-admin-key');
  const authHeader = req.headers.get('authorization');
  const validKeys = ['xp-tech-admin-2026', 'xptech2026'];

  if (customHeader && validKeys.includes(customHeader.trim())) {
    return true;
  }
  if (authHeader) {
    const token = authHeader.replace(/^Bearer\s+/i, '').trim();
    if (validKeys.includes(token)) {
      return true;
    }
  }
  return false;
}
