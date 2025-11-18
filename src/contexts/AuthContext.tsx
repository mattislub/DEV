import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import {
  authenticateUser,
  registerUser,
  requestPasswordReset,
  type LocalUser,
} from '../lib/localDatabase';

interface AuthError {
  message: string;
}

interface AuthContextType {
  user: LocalUser | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: AuthError | null }>;
  signUp: (email: string, password: string, fullName: string) => Promise<{ error: AuthError | null }>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<{ error: AuthError | null }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);
const AUTH_STORAGE_KEY = 'codesolutions-auth-user';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<LocalUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = window.localStorage.getItem(AUTH_STORAGE_KEY);
      if (stored) {
        try {
          setUser(JSON.parse(stored));
        } catch (error) {
          console.warn('Failed to parse stored user', error);
        }
      }
    }
    setLoading(false);
  }, []);

  const signIn = async (email: string, password: string) => {
    const authenticatedUser = await authenticateUser(email, password);
    if (!authenticatedUser) {
      return { error: { message: 'Invalid email or password' } };
    }

    setUser(authenticatedUser);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authenticatedUser));
    }

    return { error: null };
  };

  const signUp = async (email: string, password: string, fullName: string) => {
    try {
      const newUser = await registerUser(email, password, fullName);
      setUser(newUser);
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(newUser));
      }
      return { error: null };
    } catch (error: any) {
      return { error: { message: error.message || 'Failed to sign up' } };
    }
  };

  const signOut = async () => {
    setUser(null);
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  };

  const resetPassword = async (email: string) => {
    const exists = await requestPasswordReset(email);
    if (!exists) {
      return { error: { message: 'Email was not found in the local database' } };
    }
    return { error: null };
  };

  const value = {
    user,
    loading,
    signIn,
    signUp,
    signOut,
    resetPassword,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
