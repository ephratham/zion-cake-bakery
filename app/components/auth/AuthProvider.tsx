'use client';
import { AuthProvider as Provider } from './AuthContext';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  return <Provider>{children}</Provider>;
}