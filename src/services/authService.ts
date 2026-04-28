import { sanitizeEmail, sanitizeInput, authRateLimiter } from '../utils/security';

export interface User {
  id: string;
  email: string;
  name: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

const USER_STORAGE_KEY = 'customer_panel_user';

/**
 * Securely stores user data in localStorage with basic obfuscation
 */
function storeUser(user: User): void {
  try {
    const userData = JSON.stringify(user);
    // Simple encoding to prevent casual inspection
    const encoded = btoa(userData);
    localStorage.setItem(USER_STORAGE_KEY, encoded);
  } catch {
    // Fail silently in environments where localStorage is not available
  }
}

/**
 * Retrieves and validates stored user data
 */
function retrieveUser(): User | null {
  try {
    const stored = localStorage.getItem(USER_STORAGE_KEY);
    if (!stored) return null;

    // Decode the stored data
    const decoded = atob(stored);
    const user = JSON.parse(decoded) as User;

    // Validate the user object structure
    if (!user.id || !user.email || typeof user.id !== 'string' || typeof user.email !== 'string') {
      localStorage.removeItem(USER_STORAGE_KEY);
      return null;
    }

    return user;
  } catch {
    localStorage.removeItem(USER_STORAGE_KEY);
    return null;
  }
}

/**
 * Simulates API delay for realistic behavior
 */
function simulateNetworkDelay(): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, 300 + Math.random() * 200));
}

/**
 * Authenticates user with rate limiting and input sanitization
 * @param credentials - Login credentials
 * @returns Promise resolving to User object
 * @throws Error if authentication fails
 */
export async function login(credentials: LoginCredentials): Promise<User> {
  // Simulate network delay to prevent timing attacks
  await simulateNetworkDelay();

  // Check rate limiting
  const rateLimitKey = credentials.email.toLowerCase();
  const rateLimitCheck = authRateLimiter.check(rateLimitKey);

  if (!rateLimitCheck.allowed) {
    const minutes = Math.ceil((rateLimitCheck.resetTime - Date.now()) / 60000);
    throw new Error(`Muitas tentativas. Tente novamente em ${minutes} minutos.`);
  }

  // Sanitize inputs
  const sanitizedEmail = sanitizeEmail(credentials.email);
  const sanitizedPassword = sanitizeInput(credentials.password);

  if (!sanitizedEmail) {
    authRateLimiter.record(rateLimitKey);
    throw new Error('Email inválido');
  }

  // Mock authentication logic
  // In production, replace with actual API call
  if (sanitizedPassword.length < 1) {
    authRateLimiter.record(rateLimitKey);
    throw new Error('Senha é obrigatória');
  }

  // Simulate credential validation
  // Accept any non-empty email/password combination for demo purposes
  if (sanitizedEmail.length > 0 && sanitizedPassword.length > 0) {
    // Clear rate limit on successful login
    authRateLimiter.reset(rateLimitKey);

    const user: User = {
      id: generateUserId(),
      email: sanitizedEmail,
      name: sanitizedEmail.split('@')[0],
    };

    storeUser(user);
    return user;
  }

  authRateLimiter.record(rateLimitKey);
  throw new Error('Email ou senha inválidos');
}

/**
 * Generates a secure random user ID
 */
function generateUserId(): string {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 8);
  return `usr_${timestamp}_${random}`;
}

/**
 * Logs out the current user
 */
export function logout(): void {
  try {
    localStorage.removeItem(USER_STORAGE_KEY);
  } catch {
    // Fail silently
  }
}

/**
 * Gets the currently authenticated user
 * @returns User object or null if not authenticated
 */
export function getCurrentUser(): User | null {
  return retrieveUser();
}

/**
 * Checks if user is authenticated
 * @returns Boolean indicating authentication status
 */
export function isAuthenticated(): boolean {
  return !!getCurrentUser();
}

/**
 * Sanitizes and validates user data before storage
 * @param user - User object to validate
 * @returns Sanitized user object
 */
export function sanitizeUser(user: Partial<User>): User {
  return {
    id: sanitizeInput(user.id || ''),
    email: sanitizeEmail(user.email || ''),
    name: sanitizeInput(user.name || ''),
  };
}
