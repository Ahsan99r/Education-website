import express from 'express';
import { enrollStudent, getMyEnrollments } from '../controllers/enrollment.controller';
import { protect } from '../middleware/auth.middleware';

const router = express.Router();

// Public enrollment route
router.post('/', enrollStudent);

// Protected routes
router.get('/my', protect, getMyEnrollments);

export default router;
