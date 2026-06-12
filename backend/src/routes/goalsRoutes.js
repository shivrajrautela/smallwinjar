import { Router } from 'express';
import {
  getGoals,
  createGoal,
  getGoal,
  updateGoal,
  completeGoal,
  deleteGoal,
} from '../controllers/goalsController.js';
import protect from '../middleware/authMiddleware.js';

const router = Router();

// All goal routes are protected
router.use(protect);

// Collection-level routes
router.route('/').get(getGoals).post(createGoal);

// Single-resource routes
router.route('/:id').get(getGoal).patch(updateGoal).delete(deleteGoal);

// Goal completion — the core feature
router.patch('/:id/complete', completeGoal);

export default router;
