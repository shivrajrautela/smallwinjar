import { Router } from 'express';
import {
  getWins,
  createWin,
  getRandomWin,
  getStats,
  getWin,
  updateWin,
  deleteWin,
} from '../controllers/winsController.js';
import protect from '../middleware/authMiddleware.js';

const router = Router();

// All win routes are protected
router.use(protect);

// Collection-level routes
router.route('/').get(getWins).post(createWin);

// IMPORTANT: /random and /stats MUST come before /:id
// so Express doesn't treat "random" or "stats" as an ObjectId.
router.get('/random', getRandomWin);
router.get('/stats', getStats);

// Single-resource routes
router.route('/:id').get(getWin).patch(updateWin).delete(deleteWin);

export default router;
