import { verifyToken } from '../utils/jwtHelper.js';
import { errorResponse } from '../utils/responseHelper.js';
import User from '../models/User.js';

/**
 * Protect routes — verify the Bearer token, look up the user,
 * and attach the user document to req.user.
 */
const protect = async (req, res, next) => {
  try {
    let token;

    // Extract token from "Authorization: Bearer <token>"
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer')
    ) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return errorResponse(res, 'Not authorized, no token provided', 401);
    }

    // Verify token and decode payload
    const decoded = verifyToken(token);

    // Fetch user (password is excluded via select: false on the schema)
    const user = await User.findById(decoded.id);

    if (!user) {
      return errorResponse(res, 'Not authorized, user not found', 401);
    }

    req.user = user;
    next();
  } catch (error) {
    return errorResponse(res, 'Not authorized, token invalid', 401);
  }
};

export default protect;
