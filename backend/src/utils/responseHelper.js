/**
 * Send a standardised success response.
 * @param {import('express').Response} res
 * @param {*} data - Payload to return under the `data` key
 * @param {number} [statusCode=200]
 */
export const successResponse = (res, data, statusCode = 200) => {
  return res.status(statusCode).json({
    success: true,
    data,
  });
};

/**
 * Send a standardised error response.
 * @param {import('express').Response} res
 * @param {string} message - Human-readable error message
 * @param {number} [statusCode=400]
 * @param {string[]} [errors=[]] - Optional array of field-level errors
 */
export const errorResponse = (res, message, statusCode = 400, errors = []) => {
  return res.status(statusCode).json({
    success: false,
    message,
    errors,
  });
};
