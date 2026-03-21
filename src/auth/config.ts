// src/auth/config.ts

import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { getUserByEmail, verifyPassword } from '@/auth';
import prisma from '@/lib/prisma';

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Invalid email or password');
        }

        const user = await getUserByEmail(credentials.email);
        if (!user) {
          throw new Error('Invalid email or password');
        }

        const isValid = await verifyPassword(credentials.password, user.passwordHash);
        if (!isValid) {
          throw new Error('Invalid email or password');
        }

        // Check if email verification is required (block login until verified)
        // For MVP, we'll make this configurable via environment variable
        const requireEmailVerification = process.env.REQUIRE_EMAIL_VERIFICATION === 'true';
        if (requireEmailVerification && !user.emailVerified) {
          throw new Error('Please verify your email before logging in. Check your inbox for the verification link.');
        }

        // Check if consent needs to be refreshed (if version changed)
        const currentConsentVersion = "1.0"; // This would come from your config/database
        if (user.consentVersion !== currentConsentVersion) {
          // Consent version has changed, require re-consent
          throw new Error('Please review and accept the updated terms and privacy policy to continue.');
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        };
      },
    }),
  ],
  callbacks: {
    async session({ session, user }) {
      if (session.user) {
        (session.user as { id?: string }).id = (user as { id?: string }).id;
        // Add user metadata to session for frontend use
        // We need to declare these properties on the session user type
        // @ts-ignore - We're extending the session user type with our custom properties
        session.user.emailVerified = user.emailVerified;
        // @ts-ignore - We're extending the session user type with our custom properties
        session.user.consentGiven = user.consentGiven;
        // @ts-ignore - We're extending the session user type with our custom properties
        session.user.consentVersion = user.consentVersion;
      }
      return session;
    },
  },
  pages: {
    signIn: '/login',
    error: '/login',
  },
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  secret: process.env.NEXTAUTH_SECRET,
};