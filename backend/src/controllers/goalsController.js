import Joi from 'joi';
import Goal from '../models/Goal.js';
import Win from '../models/Win.js';
import { successResponse, errorResponse } from '../utils/responseHelper.js';

// ─── Chit-color palette (same as wins — visual consistency) ────────────────────

const CHIT_COLORS = [
  '#FFF8E7',
  '#F5ECD7',
  '#FDECC0',
  '#FDE8C9',
  '#F5E6CA',
  '#FFF0D4',
  '#FCECC8',
  '#F8E8BE',
];

const randomChitColor = () =>
  CHIT_COLORS[Math.floor(Math.random() * CHIT_COLORS.length)];

// ─── Joi schemas ───────────────────────────────────────────────────────────────

const createGoalSchema = Joi.object({
  title: Joi.string().trim().max(100).required().messages({
    'string.max': 'Title cannot exceed 100 characters',
    'any.required': 'Title is required',
  }),
  description: Joi.string().trim().max(500).allow('', null).messages({
    'string.max': 'Description cannot exceed 500 characters',
  }),
  category: Joi.string()
    .valid('social', 'skill', 'health', 'work', 'personal', 'other')
    .messages({ 'any.only': 'Invalid category' }),
  emoji: Joi.string().trim(),
  chitColor: Joi.string().trim(),
  deadline: Joi.date().allow(null),
});

const updateGoalSchema = Joi.object({
  title: Joi.string().trim().max(100).messages({
    'string.max': 'Title cannot exceed 100 characters',
  }),
  description: Joi.string().trim().max(500).allow('', null).messages({
    'string.max': 'Description cannot exceed 500 characters',
  }),
  category: Joi.string()
    .valid('social', 'skill', 'health', 'work', 'personal', 'other')
    .messages({ 'any.only': 'Invalid category' }),
  emoji: Joi.string().trim(),
  chitColor: Joi.string().trim(),
  deadline: Joi.date().allow(null),
}).min(1);

// ─── Controllers ───────────────────────────────────────────────────────────────

/**
 * @route   GET /api/goals
 * @desc    Get all goals for the authenticated user, with optional status filter
 * @access  Private
 */
export const getGoals = async (req, res, next) => {
  try {
    const filter = { userId: req.user._id };

    // Optional query-string filter: ?status=pending or ?status=completed
    if (req.query.status && ['pending', 'completed'].includes(req.query.status)) {
      filter.status = req.query.status;
    }

    const goals = await Goal.find(filter).sort({ createdAt: -1 });

    return successResponse(res, { goals });
  } catch (err) {
    next(err);
  }
};

/**
 * @route   POST /api/goals
 * @desc    Create a new goal
 * @access  Private
 */
export const createGoal = async (req, res, next) => {
  try {
    const { error, value } = createGoalSchema.validate(req.body, {
      abortEarly: false,
    });
    if (error) {
      const messages = error.details.map((d) => d.message);
      return errorResponse(res, 'Validation failed', 400, messages);
    }

    if (!value.chitColor) {
      value.chitColor = randomChitColor();
    }

    const goal = await Goal.create({ ...value, userId: req.user._id });

    return successResponse(res, { goal }, 201);
  } catch (err) {
    next(err);
  }
};

/**
 * @route   GET /api/goals/:id
 * @desc    Get a single goal by ID
 * @access  Private
 */
export const getGoal = async (req, res, next) => {
  try {
    const goal = await Goal.findById(req.params.id);

    if (!goal) {
      return errorResponse(res, 'Goal not found', 404);
    }

    if (goal.userId.toString() !== req.user._id.toString()) {
      return errorResponse(res, 'Not authorized to view this goal', 403);
    }

    return successResponse(res, { goal });
  } catch (err) {
    next(err);
  }
};

/**
 * @route   PATCH /api/goals/:id
 * @desc    Update a goal
 * @access  Private
 */
export const updateGoal = async (req, res, next) => {
  try {
    const { error, value } = updateGoalSchema.validate(req.body, {
      abortEarly: false,
    });
    if (error) {
      const messages = error.details.map((d) => d.message);
      return errorResponse(res, 'Validation failed', 400, messages);
    }

    const goal = await Goal.findById(req.params.id);

    if (!goal) {
      return errorResponse(res, 'Goal not found', 404);
    }

    if (goal.userId.toString() !== req.user._id.toString()) {
      return errorResponse(res, 'Not authorized to update this goal', 403);
    }

    Object.assign(goal, value);
    await goal.save();

    return successResponse(res, { goal });
  } catch (err) {
    next(err);
  }
};

/**
 * @route   PATCH /api/goals/:id/complete
 * @desc    Mark a goal as completed and create a corresponding Win
 * @access  Private
 *
 * This is the CORE FEATURE of the app: when a goal is achieved it moves
 * into the "jar" as a Win, preserving provenance via isFromGoal + sourceGoalId.
 */
export const completeGoal = async (req, res, next) => {
  try {
    const goal = await Goal.findById(req.params.id);

    if (!goal) {
      return errorResponse(res, 'Goal not found', 404);
    }

    if (goal.userId.toString() !== req.user._id.toString()) {
      return errorResponse(res, 'Not authorized to complete this goal', 403);
    }

    if (goal.status === 'completed') {
      return errorResponse(res, 'Goal is already completed', 400);
    }

    // 1. Mark goal as completed
    goal.status = 'completed';
    goal.completedAt = new Date();

    // 2. Create a Win from the completed goal
    const newWin = await Win.create({
      userId: req.user._id,
      title: goal.title,
      description: goal.description,
      category: goal.category,
      emoji: '🏆',
      chitColor: goal.chitColor,
      isFromGoal: true,
      sourceGoalId: goal._id,
      dateAchieved: new Date(),
    });

    // 3. Save the goal (after creating the win so we don't mark completed on failure)
    await goal.save();

    return successResponse(res, { goal, newWin });
  } catch (err) {
    next(err);
  }
};

/**
 * @route   DELETE /api/goals/:id
 * @desc    Delete a goal
 * @access  Private
 */
export const deleteGoal = async (req, res, next) => {
  try {
    const goal = await Goal.findById(req.params.id);

    if (!goal) {
      return errorResponse(res, 'Goal not found', 404);
    }

    if (goal.userId.toString() !== req.user._id.toString()) {
      return errorResponse(res, 'Not authorized to delete this goal', 403);
    }

    await goal.deleteOne();

    return successResponse(res, { message: 'Goal deleted successfully' });
  } catch (err) {
    next(err);
  }
};
