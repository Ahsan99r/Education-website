import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

const prisma = new PrismaClient();

const lessonSchema = z.object({
  title: z.string().min(1),
  moduleId: z.string(),
});

export const createLesson = async (req: Request, res: Response) => {
  try {
    const { title, moduleId } = lessonSchema.parse(req.body);

    const module = await prisma.module.findUnique({
      where: { id: moduleId },
      include: { course: true }
    });

    if (!module || module.course.instructorId !== req.user.id) {
      return res.status(403).json({ success: false, message: "Unauthorized" });
    }

    const lastLesson = await prisma.lesson.findFirst({
      where: { moduleId },
      orderBy: { order: 'desc' }
    });

    const newOrder = lastLesson ? lastLesson.order + 1 : 1;

    const lesson = await prisma.lesson.create({
      data: {
        title,
        moduleId,
        order: newOrder,
        type: "VIDEO"
      }
    });

    res.status(201).json({ success: true, data: lesson });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateLesson = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { title, description, videoUrl, isFree, type } = req.body;

        const lesson = await prisma.lesson.findUnique({
            where: { id },
            include: { module: { include: { course: true } } }
        });

        if (!lesson || lesson.module.course.instructorId !== req.user.id) {
            return res.status(403).json({ success: false, message: "Unauthorized" });
        }

        const updatedLesson = await prisma.lesson.update({
            where: { id },
            data: { 
                title, 
                description, 
                videoUrl, 
                isFree,
                type
            }
        });

        res.status(200).json({ success: true, data: updatedLesson });
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const deleteLesson = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        const lesson = await prisma.lesson.findUnique({
            where: { id },
            include: { module: { include: { course: true } } }
        });

        if (!lesson || lesson.module.course.instructorId !== req.user.id) {
            return res.status(403).json({ success: false, message: "Unauthorized" });
        }

        await prisma.lesson.delete({ where: { id } });

        res.status(200).json({ success: true, message: "Lesson deleted" });
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};
