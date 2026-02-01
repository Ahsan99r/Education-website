import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

const prisma = new PrismaClient();

const moduleSchema = z.object({
  title: z.string().min(1),
  courseId: z.string(),
});

export const createModule = async (req: Request, res: Response) => {
  try {
    const { title, courseId } = moduleSchema.parse(req.body);

    // Verify ownership
    const course = await prisma.course.findUnique({
      where: { id: courseId, instructorId: req.user.id }
    });

    if (!course) {
      return res.status(403).json({ success: false, message: "Unauthorized" });
    }

    const lastModule = await prisma.module.findFirst({
      where: { courseId },
      orderBy: { order: 'desc' }
    });

    const newOrder = lastModule ? lastModule.order + 1 : 1;

    const module = await prisma.module.create({
      data: {
        title,
        courseId,
        order: newOrder
      }
    });

    res.status(201).json({ success: true, data: module });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateModule = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { title, isPublished } = req.body;

        const module = await prisma.module.findUnique({
            where: { id },
            include: { course: true }
        });

        if (!module || module.course.instructorId !== req.user.id) {
            return res.status(403).json({ success: false, message: "Unauthorized" });
        }

        const updatedModule = await prisma.module.update({
            where: { id },
            data: { title }
        });

        res.status(200).json({ success: true, data: updatedModule });
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const deleteModule = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        const module = await prisma.module.findUnique({
            where: { id },
            include: { course: true }
        });

        if (!module || module.course.instructorId !== req.user.id) {
            return res.status(403).json({ success: false, message: "Unauthorized" });
        }

        await prisma.module.delete({ where: { id } });

        res.status(200).json({ success: true, message: "Module deleted" });
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};
