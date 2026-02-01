import express from 'express';
import { createModule, updateModule, deleteModule } from '../controllers/module.controller';
import { createLesson, updateLesson, deleteLesson } from '../controllers/lesson.controller';
import { protect, authorize } from '../middleware/auth.middleware';

const router = express.Router();

// Modules
router.post('/modules', protect, authorize('INSTRUCTOR'), createModule);
router.patch('/modules/:id', protect, authorize('INSTRUCTOR'), updateModule);
router.delete('/modules/:id', protect, authorize('INSTRUCTOR'), deleteModule);

// Lessons
router.post('/lessons', protect, authorize('INSTRUCTOR'), createLesson);
router.patch('/lessons/:id', protect, authorize('INSTRUCTOR'), updateLesson);
router.delete('/lessons/:id', protect, authorize('INSTRUCTOR'), deleteLesson);

export default router;
