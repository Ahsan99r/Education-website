import express from 'express';
import { register, login, getMe, logout, getAllUsers, updateProfile, deleteUser } from '../controllers/auth.controller';
import { protect, authorize } from '../middleware/auth.middleware';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, getMe);
router.put('/profile', protect, updateProfile);
router.get('/logout', logout);

// Admin Only
router.get('/users', protect, authorize('ADMIN'), getAllUsers);
router.delete('/users/:id', protect, authorize('ADMIN'), deleteUser);

export default router;
