import { errorResponse } from '../utils/responseHelper.js';

/**
 * Global Express error-handling middleware.
 * Normalises Mongoose, JWT, and unexpected errors into the standard envelope.
 */
const errorHandler = (err, req, res, _next) => {
  console.error('❌ Error:', err.message);

  // Mongoose bad ObjectId / cast error
  if (err.name === 'CastError') {
    return errorResponse(res, 'Resource not found', 404);
  }

  // Mongoose validation error — collect all field messages
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message);
    return errorResponse(res, 'Validation failed', 400, messages);
  }

  // MongoDB duplicate key (unique constraint)
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue).join(', ');
    return errorResponse(res, `Duplicate field value: ${field}`, 400);
  }

  // JWT-related errors
  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    return errorResponse(res, 'Not authorized', 401);
  }

  // Fallback — unexpected server error
  const statusCode = err.statusCode || 500;
  const message =
    process.env.NODE_ENV === 'production'
      ? 'Internal server error'
      : err.message || 'Internal server error';

  return errorResponse(res, message, statusCode);
};

export default errorHandler;
