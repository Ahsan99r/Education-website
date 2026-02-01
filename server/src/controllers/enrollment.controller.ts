import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { z } from 'zod';

const prisma = new PrismaClient();

const enrollmentSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  courseId: z.string(),
  batchId: z.string().optional(),
  mode: z.string().optional()
});

export const enrollStudent = async (req: Request, res: Response) => {
  try {
    const { name, email, phone, courseId, batchId, mode } = enrollmentSchema.parse(req.body);

    // 1. Check if Course exists
    const course = await prisma.course.findUnique({ where: { id: courseId } });
    if (!course) {
        return res.status(404).json({ success: false, message: "Course not found" });
    }

    // 2. Check or Create User
    let user = await prisma.user.findUnique({ where: { email } });
    let isNewUser = false;

    if (!user) {
        // Create new user
        const hashedPassword = await bcrypt.hash("Welcome123", 12);
        user = await prisma.user.create({
            data: {
                name,
                email,
                phone: phone || null,
                password: hashedPassword,
                role: 'STUDENT'
            }
        });
        isNewUser = true;
    }

    // 3. Check if already enrolled
    const existingEnrollment = await prisma.enrollment.findUnique({
        where: {
            userId_courseId: {
                userId: user.id,
                courseId
            }
        }
    });

    if (existingEnrollment) {
        return res.status(400).json({ success: false, message: "User already enrolled in this course" });
    }

    // 4. Create Enrollment
    const enrollment = await prisma.enrollment.create({
        data: {
            userId: user.id,
            courseId,
            batchId: batchId || null,
            mode: mode || "ONLINE"
        }
    });

    res.status(201).json({ 
        success: true, 
        message: isNewUser ? "Enrollment successful. Account created with password 'Welcome123'" : "Enrollment successful.",
        data: enrollment 
    });

  } catch (error: any) {
    if (error instanceof z.ZodError) {
        return res.status(400).json({ success: false, message: error.errors });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getMyEnrollments = async (req: Request, res: Response) => {
    try {
        const enrollments = await prisma.enrollment.findMany({
            where: { userId: req.user.id },
            include: {
                course: {
                    include: {
                        instructor: { select: { name: true } },
                        _count: { select: { modules: true } }
                    }
                }
            },
            orderBy: { createdAt: 'desc' }
        });
        res.status(200).json({ success: true, data: enrollments });
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};
