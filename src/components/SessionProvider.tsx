// src/components/SessionProvider.tsx

'use client';

import { ReactNode } from 'react';
import { SessionProvider } from 'next-auth/react';

interface SessionProviderProps {
  children: ReactNode;
}

export default function SessionProviderWrapper({ children }: SessionProviderProps) {
  return <SessionProvider>{children}</SessionProvider>;
}