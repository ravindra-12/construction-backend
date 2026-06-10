import prisma from '../../config/prisma';
import {
  comparePassword,
  hashPassword,
} from '../../utils/hash';
import { generateToken } from '../../utils/jwt';

export const registerUser = async (
  data: any
) => {
  const existingUser =
    await prisma.user.findUnique({
      where: {
        email: data.email,
      },
    });

  if (existingUser) {
    throw new Error(
      'User already exists'
    );
  }

  const hashedPassword =
    await hashPassword(
      data.password
    );

  const user =
    await prisma.user.create({
      data: {
        ...data,
        password:
          hashedPassword,
        role: 'SUPER_ADMIN',
      },
    });

  const token =
    generateToken({
      id: user.id,
      role: user.role,
    });

  return {
    user,
    token,
  };
};

export const loginUser = async (
  email: string,
  password: string
) => {
  const user =
    await prisma.user.findUnique({
      where: { email },
    });

  if (!user) {
    throw new Error(
      'Invalid credentials'
    );
  }

  const isMatched =
    await comparePassword(
      password,
      user.password
    );

  if (!isMatched) {
    throw new Error(
      'Invalid credentials'
    );
  }

  const token =
    generateToken({
      id: user.id,
      role: user.role,
    });

  return {
    user,
    token,
  };
};