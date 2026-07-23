import type { User } from 'firebase/auth';
import { registerUser, loginUser, logoutUser } from '../../services/authService';

/**
 * Validates credentials and registers a new user via authService.
 */
export async function register(email: string, password: string): Promise<User> {
  const normalizedEmail = email ? email.trim().toLowerCase() : '';

  if (!normalizedEmail || !password || !password.trim()) {
    throw new Error('Email and password are required.');
  }

  if (password.length < 6) {
    throw new Error('Password must contain at least 6 characters.');
  }

  return await registerUser(normalizedEmail, password);
}

/**
 * Validates credentials and logs in an existing user via authService.
 */
export async function login(email: string, password: string): Promise<User> {
  const normalizedEmail = email ? email.trim().toLowerCase() : '';

  if (!normalizedEmail || !password || !password.trim()) {
    throw new Error('Email and password are required.');
  }

  if (password.length < 6) {
    throw new Error('Password must contain at least 6 characters.');
  }

  return await loginUser(normalizedEmail, password);
}

/**
 * Logs out the current user via authService.
 */
export async function logout(): Promise<void> {
  await logoutUser();
}
