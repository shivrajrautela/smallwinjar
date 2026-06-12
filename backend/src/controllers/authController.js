import Joi from 'joi';
import User from '../models/User.js';
import { generateToken } from '../utils/jwtHelper.js';
import { successResponse, errorResponse } from '../utils/responseHelper.js';

// ─── Joi schemas ───────────────────────────────────────────────────────────────

const registerSchema = Joi.object({
  username: Joi.string().trim().min(2).max(30).required().messages({
    'string.min': 'Username must be at least 2 characters',
    'string.max': 'Username cannot exceed 30 characters',
    'any.required': 'Username is required',
  }),
  email: Joi.string().trim().email().required().messages({
    'string.email': 'Please provide a valid email address',
    'any.required': 'Email is required',
  }),
  password: Joi.string().min(6).required().messages({
    'string.min': 'Password must be at least 6 characters',
    'any.required': 'Password is required',
  }),
});

const loginSchema = Joi.object({
  email: Joi.string().trim().email().required().messages({
    'string.email': 'Please provide a valid email address',
    'any.required': 'Email is required',
  }),
  password: Joi.string().required().messages({
    'any.required': 'Password is required',
  }),
});

const updateMeSchema = Joi.object({
  username: Joi.string().trim().min(2).max(30).messages({
    'string.min': 'Username must be at least 2 characters',
    'string.max': 'Username cannot exceed 30 characters',
  }),
  avatar: Joi.string().trim(),
}).min(1); // At least one field must be present

// ─── Helpers ───────────────────────────────────────────────────────────────────

/** Strip password and version key from the user document for the response. */
const sanitizeUser = (user) => ({
  _id: user._id,
  username: user.username,
  email: user.email,
  avatar: user.avatar,
  createdAt: user.createdAt,
  updatedAt: user.updatedAt,
});

// ─── Controllers ───────────────────────────────────────────────────────────────

/**
 * @route   POST /api/auth/register
 * @desc    Register a new user
 * @access  Public
 */
export const register = async (req, res, next) => {
  try {
    // Validate request body
    const { error, value } = registerSchema.validate(req.body, {
      abortEarly: false,
    });
    if (error) {
      const messages = error.details.map((d) => d.message);
      return errorResponse(res, 'Validation failed', 400, messages);
    }

    const { username, email, password } = value;

    // Check for existing user by email or username
    const existingUser = await User.findOne({
      $or: [{ email: email.toLowerCase() }, { username }],
    });

    if (existingUser) {
      const field =
        existingUser.email === email.toLowerCase() ? 'email' : 'username';
      return errorResponse(res, `A user with that ${field} already exists`, 400);
    }

    // Create user (password hashed by pre-save hook)
    const user = await User.create({ username, email, password });

    const token = generateToken(user._id);

    return successResponse(
      res,
      { user: sanitizeUser(user), token },
      201
    );
  } catch (err) {
    next(err);
  }
};

/**
 * @route   POST /api/auth/login
 * @desc    Authenticate user & return token
 * @access  Public
 */
export const login = async (req, res, next) => {
  try {
    const { error, value } = loginSchema.validate(req.body, {
      abortEarly: false,
    });
    if (error) {
      const messages = error.details.map((d) => d.message);
      return errorResponse(res, 'Validation failed', 400, messages);
    }

    const { email, password } = value;

    // Explicitly select password (excluded by default)
    const user = await User.findOne({ email: email.toLowerCase() }).select(
      '+password'
    );

    if (!user) {
      return errorResponse(res, 'Invalid email or password', 401);
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return errorResponse(res, 'Invalid email or password', 401);
    }

    const token = generateToken(user._id);

    return successResponse(res, { user: sanitizeUser(user), token });
  } catch (err) {
    next(err);
  }
};

/**
 * @route   POST /api/auth/logout
 * @desc    Logout (client-side token removal)
 * @access  Private
 */
export const logout = async (_req, res, _next) => {
  return successResponse(res, { message: 'Logged out successfully' });
};

/**
 * @route   GET /api/auth/me
 * @desc    Get current user profile
 * @access  Private
 */
export const getMe = async (req, res, _next) => {
  return successResponse(res, { user: sanitizeUser(req.user) });
};

/**
 * @route   PATCH /api/auth/me
 * @desc    Update current user's username or avatar
 * @access  Private
 */
export const updateMe = async (req, res, next) => {
  try {
    const { error, value } = updateMeSchema.validate(req.body, {
      abortEarly: false,
    });
    if (error) {
      const messages = error.details.map((d) => d.message);
      return errorResponse(res, 'Validation failed', 400, messages);
    }

    const user = await User.findByIdAndUpdate(req.user._id, value, {
      new: true,
      runValidators: true,
    });

    return successResponse(res, { user: sanitizeUser(user) });
  } catch (err) {
    next(err);
  }
};
