// src/app/api/register/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { createUser, getUserByEmail } from '@/auth';
import { z } from 'zod';
import prisma from '@/lib/prisma';
import crypto from 'crypto';

const registerSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email format'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string().min(8, 'Please confirm your password'),
  consentGiven: z.boolean().refine(val => val === true, { message: 'Must consent to terms and privacy' }),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = registerSchema.safeParse(body);

    if (!parsed.success) {
      const errors = parsed.error.issues.map((e) => e.message);
      return NextResponse.json({ message: errors }, { status: 400 });
    }

    const { name, email, password, confirmPassword, consentGiven } = parsed.data;

    if (password !== confirmPassword) {
      return NextResponse.json({ message: ['Passwords do not match'] }, { status: 400 });
    }

    const existingUser = await getUserByEmail(email);
    if (existingUser) {
      return NextResponse.json({ message: ['Email already in use'] }, { status: 400 });
    }

    const user = await createUser(email, password, name);

    // Update user with consent metadata
    await prisma.user.update({
      where: { id: user.id },
      data: {
        consentGiven: true,
        consentVersion: "1.0",
        consentAt: new Date(),
        consentIp: request.headers.get('x-forwarded-for') ?? request.headers.get('x-real-ip') ?? '',
        consentUserAgent: request.headers.get('user-agent') ?? '',
      },
    });

    // Create email verification token
    const token = crypto.randomBytes(32).toString('hex');
    const tokenHash = crypto.createHash('sha256').update(token).digest('hex');

    await prisma.emailVerificationToken.create({
      data: {
        userId: user.id,
        tokenHash,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
      },
    });

    // In a real application, you would send an email here
    // For now, we log the token (in production, use a proper email service)
    console.log(`Verification email sent to ${email} with token: ${token}`);

    return NextResponse.json({ 
      message: 'User registered successfully. Please check your email to verify your account.',
      user: { id: user.id, name: user.name, email: user.email }
    }, { status: 201 });
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json({ message: ['Internal server error'] }, { status: 500 });
  }
}