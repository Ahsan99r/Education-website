import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { signToken } from '../utils/jwt';
import { z } from 'zod';

const prisma = new PrismaClient();

// Validation Schemas
const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(['STUDENT', 'INSTRUCTOR']).optional()
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string()
});

// Cookie Options
const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
};

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password, role } = registerSchema.parse(req.body);

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'Email already registered' });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: role || 'STUDENT'
      },
      select: { id: true, name: true, email: true, role: true, createdAt: true }
    });

    const token = signToken({ id: user.id, role: user.role });

    res.cookie('token', token, cookieOptions);

    res.status(201).json({ success: true, token, data: user });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
        return res.status(400).json({ success: false, message: error.errors });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = loginSchema.parse(req.body);

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const token = signToken({ id: user.id, role: user.role });

    res.cookie('token', token, cookieOptions);

    // Remove password from response
    const { password: _, ...userData } = user;

    res.status(200).json({ success: true, token, data: userData });
  } catch (error: any) {
     if (error instanceof z.ZodError) {
        return res.status(400).json({ success: false, message: error.errors });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getMe = async (req: Request, res: Response) => {
  try {
    const user = req.user;
    res.status(200).json({ success: true, data: user });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const logout = (req: Request, res: Response) => {
  res.cookie('token', '', {
    httpOnly: true,
    expires: new Date(0),
    secure: process.env.NODE_ENV === 'production',
  });
  res.status(200).json({ success: true, message: 'Logged out successfully' });
};

export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const users = await prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        phone: true,
        createdAt: true
      }
    });
    res.status(200).json({ success: true, data: users });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateProfileSchema = z.object({
  name: z.string().min(2).optional(),
  phone: z.string().optional(),
  password: z.string().min(6).optional(),
  email: z.string().email().optional()
});

export const updateProfile = async (req: Request, res: Response) => {
  try {
    const { name, phone, password, email } = updateProfileSchema.parse(req.body);
    const userId = req.user.id;

    const dataToUpdate: any = {};
    if (name) dataToUpdate.name = name;
    if (phone) dataToUpdate.phone = phone;
    if (email && email !== req.user.email) {
        // Check if email is taken
        const existing = await prisma.user.findUnique({ where: { email } });
        if (existing) return res.status(400).json({ success: false, message: "Email already in use" });
        dataToUpdate.email = email;
    }
    if (password) {
        dataToUpdate.password = await bcrypt.hash(password, 12);
    }

    const updatedUser = await prisma.user.update({
        where: { id: userId },
        data: dataToUpdate,
        select: { id: true, name: true, email: true, phone: true, role: true }
    });

    res.status(200).json({ success: true, data: updatedUser, message: "Profile updated successfully" });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
        return res.status(400).json({ success: false, message: error.errors });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const user = await prisma.user.findUnique({ where: { id } });
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }
        await prisma.user.delete({ where: { id } });
        res.status(200).json({ success: true, message: "User deleted successfully" });
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};
