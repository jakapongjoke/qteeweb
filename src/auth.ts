// src/auth.ts

import bcrypt from 'bcryptjs';
import prisma from '@/lib/prisma';

export const hashPassword = async (password: string): Promise<string> => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
};

export const verifyPassword = async (password: string, hash: string): Promise<boolean> => {
  return bcrypt.compare(password, hash);
};

export const getUserByEmail = async (email: string) => {
  return prisma.user.findUnique({ where: { email } });
};

export const authenticateUser = async (email: string, password: string): Promise<boolean> => {
  const user = await getUserByEmail(email);
  if (!user) return false;
  return verifyPassword(password, user.passwordHash);
};

export const createUser = async (email: string, password: string, name: string) => {
  const hashedPassword = await hashPassword(password);
  return prisma.user.create({
    data: {
      email,
      passwordHash: hashedPassword,
      name,
    },
  });
};