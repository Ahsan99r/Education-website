import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

const prisma = new PrismaClient();

const courseSchema = z.object({
  title: z.string().min(3),
  description: z.string().optional(),
  price: z.number().min(0).optional(),
  categoryId: z.string().optional(),
  duration: z.string().optional(),
  learningOutcomes: z.string().optional()
});

export const createCourse = async (req: Request, res: Response) => {
  try {
    const { title, description, price, categoryId, duration, learningOutcomes } = courseSchema.parse(req.body);
    const instructorId = req.user.id;

    const course = await prisma.course.create({
      data: {
        title,
        description,
        price: price || 0,
        instructorId,
        categoryId,
        duration,
        learningOutcomes,
        isPublished: false 
      }
    });

    res.status(201).json({ success: true, data: course });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
        return res.status(400).json({ success: false, message: error.errors });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getCourses = async (req: Request, res: Response) => {
  try {
    const courses = await prisma.course.findMany({
      where: {
        isPublished: true
      },
      include: {
        instructor: {
          select: { name: true }
        },
        category: true,
        _count: {
          select: { modules: true }
        }
      }
    });
    res.status(200).json({ success: true, data: courses });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getCourse = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const course = await prisma.course.findUnique({
      where: { id },
      include: {
        instructor: { select: { name: true, bio: true, avatar: true } },
        modules: {
          include: {
            lessons: {
                where: { isFree: true }, // Only show free lessons preview unless enrolled? 
                // In a real app, we would check enrollment here or in a separate query
            }
          },
          orderBy: { order: 'asc' }
        }
      }
    });

    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }

    res.status(200).json({ success: true, data: course });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateCourse = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { title, description, price, isPublished, categoryId, level, thumbnail, duration, learningOutcomes } = req.body;

        const course = await prisma.course.findUnique({
            where: { id },
        });

        if (!course || course.instructorId !== req.user.id) {
            return res.status(403).json({ success: false, message: "Unauthorized" });
        }

        const updatedCourse = await prisma.course.update({
            where: { id },
            data: {
                title,
                description,
                price,
                isPublished,
                categoryId,
                level,
                thumbnail,
                duration,
                learningOutcomes
            }
        });

        res.status(200).json({ success: true, data: updatedCourse });
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const getInstructorCourses = async (req: Request, res: Response) => {
    try {
        const courses = await prisma.course.findMany({
            where: { instructorId: req.user.id },
            orderBy: { createdAt: 'desc' },
            include: { category: true }
        });
        res.status(200).json({ success: true, data: courses });
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const deleteCourse = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        const course = await prisma.course.findUnique({
            where: { id },
        });

        if (!course) {
            return res.status(404).json({ success: false, message: "Course not found" });
        }

        if (course.instructorId !== req.user.id) {
            return res.status(403).json({ success: false, message: "Unauthorized to delete this course" });
        }

        await prisma.course.delete({
            where: { id },
        });

        res.status(200).json({ success: true, message: "Course deleted successfully" });
    } catch (error: any) {
        console.error("Delete course error:", error);
        res.status(500).json({ success: false, message: "Failed to delete course" });
    }
};
