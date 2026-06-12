import Joi from 'joi';
import mongoose from 'mongoose';
import Win from '../models/Win.js';
import { successResponse, errorResponse } from '../utils/responseHelper.js';

// ─── Chit-color palette (warm parchment tones) ────────────────────────────────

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

/** Pick a random chit colour from the palette. */
const randomChitColor = () =>
  CHIT_COLORS[Math.floor(Math.random() * CHIT_COLORS.length)];

// ─── Joi schemas ───────────────────────────────────────────────────────────────

const createWinSchema = Joi.object({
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
  dateAchieved: Joi.date(),
});

const updateWinSchema = Joi.object({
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
  dateAchieved: Joi.date(),
}).min(1);

// ─── Controllers ───────────────────────────────────────────────────────────────

/**
 * @route   GET /api/wins
 * @desc    Get all wins for the authenticated user
 * @access  Private
 */
export const getWins = async (req, res, next) => {
  try {
    const wins = await Win.find({ userId: req.user._id }).sort({
      createdAt: -1,
    });
    return successResponse(res, { wins });
  } catch (err) {
    next(err);
  }
};

/**
 * @route   POST /api/wins
 * @desc    Create a new win
 * @access  Private
 */
export const createWin = async (req, res, next) => {
  try {
    const { error, value } = createWinSchema.validate(req.body, {
      abortEarly: false,
    });
    if (error) {
      const messages = error.details.map((d) => d.message);
      return errorResponse(res, 'Validation failed', 400, messages);
    }

    // Auto-assign a chit colour if the client didn't provide one
    if (!value.chitColor) {
      value.chitColor = randomChitColor();
    }

    const win = await Win.create({ ...value, userId: req.user._id });

    return successResponse(res, { win }, 201);
  } catch (err) {
    next(err);
  }
};

/**
 * @route   GET /api/wins/random
 * @desc    Get a random win from the user's jar
 * @access  Private
 */
export const getRandomWin = async (req, res, next) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user._id);

    const result = await Win.aggregate([
      { $match: { userId } },
      { $sample: { size: 1 } },
    ]);

    if (!result.length) {
      return errorResponse(
        res,
        'No wins found — start adding some!',
        404
      );
    }

    return successResponse(res, { win: result[0] });
  } catch (err) {
    next(err);
  }
};

/**
 * @route   GET /api/wins/stats
 * @desc    Get win statistics for the authenticated user
 * @access  Private
 */
export const getStats = async (req, res, next) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user._id);
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const [stats] = await Win.aggregate([
      { $match: { userId } },
      {
        $facet: {
          total: [{ $count: 'count' }],
          byCategory: [
            { $group: { _id: '$category', count: { $sum: 1 } } },
            { $sort: { count: -1 } },
          ],
          last30Days: [
            { $match: { createdAt: { $gte: thirtyDaysAgo } } },
            { $count: 'count' },
          ],
        },
      },
    ]);

    return successResponse(res, {
      stats: {
        total: stats.total[0]?.count || 0,
        byCategory: stats.byCategory,
        last30Days: stats.last30Days[0]?.count || 0,
      },
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @route   GET /api/wins/:id
 * @desc    Get a single win by ID
 * @access  Private
 */
export const getWin = async (req, res, next) => {
  try {
    const win = await Win.findById(req.params.id);

    if (!win) {
      return errorResponse(res, 'Win not found', 404);
    }

    // Verify ownership
    if (win.userId.toString() !== req.user._id.toString()) {
      return errorResponse(res, 'Not authorized to view this win', 403);
    }

    return successResponse(res, { win });
  } catch (err) {
    next(err);
  }
};

/**
 * @route   PATCH /api/wins/:id
 * @desc    Update a win
 * @access  Private
 */
export const updateWin = async (req, res, next) => {
  try {
    const { error, value } = updateWinSchema.validate(req.body, {
      abortEarly: false,
    });
    if (error) {
      const messages = error.details.map((d) => d.message);
      return errorResponse(res, 'Validation failed', 400, messages);
    }

    const win = await Win.findById(req.params.id);

    if (!win) {
      return errorResponse(res, 'Win not found', 404);
    }

    if (win.userId.toString() !== req.user._id.toString()) {
      return errorResponse(res, 'Not authorized to update this win', 403);
    }

    // Apply validated updates
    Object.assign(win, value);
    await win.save();

    return successResponse(res, { win });
  } catch (err) {
    next(err);
  }
};

/**
 * @route   DELETE /api/wins/:id
 * @desc    Delete a win
 * @access  Private
 */
export const deleteWin = async (req, res, next) => {
  try {
    const win = await Win.findById(req.params.id);

    if (!win) {
      return errorResponse(res, 'Win not found', 404);
    }

    if (win.userId.toString() !== req.user._id.toString()) {
      return errorResponse(res, 'Not authorized to delete this win', 403);
    }

    await win.deleteOne();

    return successResponse(res, { message: 'Win deleted successfully' });
  } catch (err) {
    next(err);
  }
};
