import jwt from 'jsonwebtoken';
import config from '../config/env.js';

/**
 * Generate a signed JWT for the given user ID.
 * @param {string} userId - Mongoose ObjectId as string
 * @returns {string} Signed JWT
 */
export const generateToken = (userId) => {
  return jwt.sign({ id: userId }, config.jwtSecret, {
    expiresIn: config.jwtExpire,
  });
};

/**
 * Verify and decode a JWT.
 * @param {string} token - The JWT to verify
 * @returns {object} Decoded payload ({ id, iat, exp })
 * @throws {JsonWebTokenError|TokenExpiredError}
 */
export const verifyToken = (token) => {
  return jwt.verify(token, config.jwtSecret);
};
