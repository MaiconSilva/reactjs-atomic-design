/**
 * Security utilities for input sanitization and XSS protection
 * This module provides functions to prevent common security vulnerabilities
 */

// List of potentially dangerous HTML tags to sanitize
const DANGEROUS_TAGS = [
  'script', 'iframe', 'object', 'embed', 'form', 'input',
  'textarea', 'button', 'select', 'option', 'style', 'link',
  'meta', 'base', 'head', 'body', 'html', 'applet',
  'frame', 'frameset', 'noframes'
];

// List of dangerous event handlers
const DANGEROUS_ATTRIBUTES = [
  'onabort', 'onactivate', 'onafterprint', 'onafterupdate', 'onbeforeactivate',
  'onbeforecopy', 'onbeforecut', 'onbeforedeactivate', 'onbeforeeditfocus',
  'onbeforepaste', 'onbeforeprint', 'onbeforeunload', 'onbeforeupdate',
  'onblur', 'onbounce', 'oncellchange', 'onchange', 'onclick',
  'oncontextmenu', 'oncontrolselect', 'oncopy', 'oncut', 'ondataavailable',
  'ondatasetchanged', 'ondatasetcomplete', 'ondblclick', 'ondeactivate',
  'ondrag', 'ondragend', 'ondragenter', 'ondragleave', 'ondragover',
  'ondragstart', 'ondrop', 'onerror', 'onerrorupdate', 'onfilterchange',
  'onfinish', 'onfocus', 'onfocusin', 'onfocusout', 'onhashchange',
  'onhelp', 'oninput', 'onkeydown', 'onkeypress', 'onkeyup',
  'onlayoutcomplete', 'onload', 'onlosecapture', 'onmessage', 'onmousedown',
  'onmouseenter', 'onmouseleave', 'onmousemove', 'onmouseout', 'onmouseover',
  'onmouseup', 'onmousewheel', 'onmove', 'onmoveend', 'onmovestart',
  'onoffline', 'ononline', 'onpage', 'onpaste', 'onpopstate',
  'onpropertychange', 'onreadystatechange', 'onreset', 'onresize',
  'onresizeend', 'onresizestart', 'onrowenter', 'onrowexit', 'onrowsdelete',
  'onrowsinserted', 'onscroll', 'onsearch', 'onselect', 'onselectionchange',
  'onselectstart', 'onstart', 'onstop', 'onstorage', 'onsubmit',
  'onunload', 'onzoom'
];

/**
 * Sanitizes a string by removing HTML tags and dangerous content
 * @param input - The string to sanitize
 * @returns Sanitized string
 */
export function sanitizeInput(input: string): string {
  if (typeof input !== 'string') return '';

  // Remove HTML tags
  let sanitized = input.replace(/<[^>]*>/g, '');

  // Remove potentially dangerous characters
  sanitized = sanitized
    .replace(/javascript:/gi, '')
    .replace(/data:/gi, '')
    .replace(/vbscript:/gi, '')
    .replace(/on\w+\s*=/gi, '') // Remove event handlers
    .replace(/&#[\w]+;/g, '') // Remove numeric entities
    .replace(/&#x[\w]+;/g, ''); // Remove hex entities

  // Trim and limit length
  return sanitized.trim().slice(0, 10000);
}

/**
 * Sanitizes HTML content by allowing only safe tags and attributes
 * @param html - The HTML string to sanitize
 * @returns Sanitized HTML string
 */
export function sanitizeHTML(html: string): string {
  if (typeof html !== 'string') return '';

  // Remove dangerous tags
  let sanitized = html;
  DANGEROUS_TAGS.forEach(tag => {
    const regex = new RegExp(`<${tag}[^>]*>.*?</${tag}>|<${tag}[^>]*/?>`, 'gi');
    sanitized = sanitized.replace(regex, '');
  });

  // Remove dangerous attributes
  DANGEROUS_ATTRIBUTES.forEach(attr => {
    const regex = new RegExp(`${attr}=["'][^"']*["']`, 'gi');
    sanitized = sanitized.replace(regex, '');
  });

  return sanitized;
}

/**
 * Escapes special HTML characters to prevent XSS
 * @param text - The text to escape
 * @returns Escaped string safe for HTML insertion
 */
export function escapeHTML(text: string): string {
  if (typeof text !== 'string') return '';

  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

/**
 * Validates and sanitizes an email address
 * @param email - The email to validate
 * @returns Sanitized email or empty string if invalid
 */
export function sanitizeEmail(email: string): string {
  if (typeof email !== 'string') return '';

  const sanitized = email.trim().toLowerCase();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(sanitized)) {
    return '';
  }

  return sanitized.slice(0, 254);
}

/**
 * Sanitizes a URL to prevent javascript: and data: schemes
 * @param url - The URL to sanitize
 * @returns Sanitized URL or empty string if dangerous
 */
export function sanitizeURL(url: string): string {
  if (typeof url !== 'string') return '';

  const sanitized = url.trim();
  const dangerousSchemes = /^(javascript|data|vbscript|file):/i;

  if (dangerousSchemes.test(sanitized)) {
    return '';
  }

  return sanitized.slice(0, 2048);
}

/**
 * Sanitizes a phone number, keeping only digits and common separators
 * @param phone - The phone number to sanitize
 * @returns Sanitized phone number
 */
export function sanitizePhone(phone: string): string {
  if (typeof phone !== 'string') return '';

  return phone
    .replace(/[^\d\s\-\+\(\)]/g, '')
    .trim()
    .slice(0, 20);
}

/**
 * Sanitizes a document number (CPF/CNPJ), keeping only digits
 * @param document - The document number to sanitize
 * @returns Sanitized document number
 */
export function sanitizeDocument(document: string): string {
  if (typeof document !== 'string') return '';

  return document
    .replace(/[^\d]/g, '')
    .slice(0, 14);
}

/**
 * Deep sanitizes an object's string properties
 * @param obj - The object to sanitize
 * @returns Object with sanitized string properties
 */
export function deepSanitize<T extends Record<string, unknown>>(obj: T): T {
  if (typeof obj !== 'object' || obj === null) {
    return obj;
  }

  const sanitized: Record<string, unknown> = {};

  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      const value = obj[key];

      if (typeof value === 'string') {
        sanitized[key] = sanitizeInput(value);
      } else if (typeof value === 'object' && value !== null) {
        sanitized[key] = deepSanitize(value as Record<string, unknown>);
      } else {
        sanitized[key] = value;
      }
    }
  }

  return sanitized as T;
}

/**
 * Generates a secure random string for use as a token or nonce
 * @param length - The length of the random string
 * @returns Random string
 */
export function generateSecureToken(length: number = 32): string {
  const array = new Uint8Array(length);
  crypto.getRandomValues(array);
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
}

/**
 * Validates a password strength
 * @param password - The password to validate
 * @returns Object with validation result and message
 */
export function validatePasswordStrength(password: string): {
  isValid: boolean;
  message: string;
  score: number;
} {
  if (typeof password !== 'string') {
    return { isValid: false, message: 'Senha inválida', score: 0 };
  }

  let score = 0;
  const checks = {
    length: password.length >= 8,
    lowercase: /[a-z]/.test(password),
    uppercase: /[A-Z]/.test(password),
    number: /\d/.test(password),
    special: /[!@#$%^&*(),.?":{}|<>]/.test(password),
  };

  score = Object.values(checks).filter(Boolean).length;

  const isValid = checks.length && score >= 3;

  const messages: string[] = [];
  if (!checks.length) messages.push('mínimo 8 caracteres');
  if (!checks.lowercase) messages.push('letra minúscula');
  if (!checks.uppercase) messages.push('letra maiúscula');
  if (!checks.number) messages.push('número');
  if (!checks.special) messages.push('caractere especial');

  return {
    isValid,
    message: isValid ? 'Senha forte' : `Adicione: ${messages.join(', ')}`,
    score,
  };
}

/**
 * Rate limiter utility for preventing brute force attacks
 */
export class RateLimiter {
  private attempts: Map<string, { count: number; timestamp: number }> = new Map();
  private maxAttempts: number;
  private windowMs: number;

  constructor(maxAttempts: number = 5, windowMs: number = 60000) {
    this.maxAttempts = maxAttempts;
    this.windowMs = windowMs;
  }

  /**
   * Check if an action is allowed for a given key
   * @param key - Unique identifier (e.g., IP address or user ID)
   * @returns Object with allowed status and remaining attempts
   */
  check(key: string): { allowed: boolean; remaining: number; resetTime: number } {
    const now = Date.now();
    const attempt = this.attempts.get(key);

    if (!attempt) {
      return { allowed: true, remaining: this.maxAttempts - 1, resetTime: now + this.windowMs };
    }

    if (now - attempt.timestamp > this.windowMs) {
      // Reset window
      this.attempts.set(key, { count: 1, timestamp: now });
      return { allowed: true, remaining: this.maxAttempts - 1, resetTime: now + this.windowMs };
    }

    if (attempt.count >= this.maxAttempts) {
      return {
        allowed: false,
        remaining: 0,
        resetTime: attempt.timestamp + this.windowMs,
      };
    }

    return {
      allowed: true,
      remaining: this.maxAttempts - attempt.count - 1,
      resetTime: attempt.timestamp + this.windowMs,
    };
  }

  /**
   * Record an attempt for a given key
   * @param key - Unique identifier
   */
  record(key: string): void {
    const now = Date.now();
    const attempt = this.attempts.get(key);

    if (!attempt || now - attempt.timestamp > this.windowMs) {
      this.attempts.set(key, { count: 1, timestamp: now });
    } else {
      attempt.count++;
    }
  }

  /**
   * Reset attempts for a given key
   * @param key - Unique identifier
   */
  reset(key: string): void {
    this.attempts.delete(key);
  }
}

// Create a global rate limiter for authentication
export const authRateLimiter = new RateLimiter(5, 15 * 60 * 1000); // 5 attempts per 15 minutes
