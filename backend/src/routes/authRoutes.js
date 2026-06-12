import { Router } from 'express';
import {
  register,
  login,
  logout,
  getMe,
  updateMe,
} from '../controllers/authController.js';
import protect from '../middleware/authMiddleware.js';
import { authLimiter } from '../middleware/rateLimiter.js';

const router = Router();

// Public — rate-limited
router.post('/register', authLimiter, register);
router.post('/login', authLimiter, login);

// Private — requires valid JWT
router.post('/logout', protect, logout);
router.get('/me', protect, getMe);
router.patch('/me', protect, updateMe);

export default router;
