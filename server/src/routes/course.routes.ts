import express from 'express';
import { createCourse, getCourses, getCourse, updateCourse, getInstructorCourses, deleteCourse } from '../controllers/course.controller';
import { getBatches, createBatch } from '../controllers/batch.controller';
import { protect, authorize } from '../middleware/auth.middleware';

const router = express.Router();

// Public
router.get('/', getCourses);
router.get('/:id', getCourse);
router.get('/:courseId/batches', getBatches);

// Protected (Instructor only)
router.get('/instructor/all', protect, authorize('INSTRUCTOR', 'ADMIN'), getInstructorCourses);
router.post('/', protect, authorize('INSTRUCTOR', 'ADMIN'), createCourse);
router.patch('/:id', protect, authorize('INSTRUCTOR', 'ADMIN'), updateCourse);
router.delete('/:id', protect, authorize('INSTRUCTOR', 'ADMIN'), deleteCourse);

// Batch Routes
router.post('/:courseId/batches', protect, authorize('INSTRUCTOR', 'ADMIN'), createBatch);

export default router;
