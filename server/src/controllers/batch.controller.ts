import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

const prisma = new PrismaClient();

const batchSchema = z.object({
  name: z.string(),
  startDate: z.string(), // ISO string
  endDate: z.string(),   // ISO string
  startTime: z.string(),
  endTime: z.string(),
  days: z.string(),
  maxStudents: z.number().int().positive()
});

export const getBatches = async (req: Request, res: Response) => {
    try {
        const { courseId } = req.params;
        const batches = await prisma.batch.findMany({
            where: { courseId },
            orderBy: { startDate: 'asc' },
            include: {
                _count: {
                    select: { enrollments: true }
                }
            }
        });
        res.status(200).json({ success: true, data: batches });
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const createBatch = async (req: Request, res: Response) => {
    try {
        const { courseId } = req.params;
        const data = batchSchema.parse(req.body);

        // Verify course ownership
        const course = await prisma.course.findUnique({ where: { id: courseId } });
        if (!course) return res.status(404).json({ success: false, message: "Course not found" });
        if (course.instructorId !== req.user.id) { // Assuming admin check is in middleware
             return res.status(403).json({ success: false, message: "Unauthorized" });
        }

        const batch = await prisma.batch.create({
            data: {
                ...data,
                startDate: new Date(data.startDate),
                endDate: new Date(data.endDate),
                courseId
            }
        });

        res.status(201).json({ success: true, data: batch });
    } catch (error: any) {
         if (error instanceof z.ZodError) {
            return res.status(400).json({ success: false, message: error.errors });
        }
        res.status(500).json({ success: false, message: error.message });
    }
};
