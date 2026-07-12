const ApiResponse = require('../utils/response');

const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  // Prisma errors
  if (err.code === 'P2002') {
    return ApiResponse.error(res, 'Duplicate entry. Record already exists.', 409);
  }

  if (err.code === 'P2025') {
    return ApiResponse.error(res, 'Record not found', 404);
  }

  // Validation errors
  if (err.name === 'ZodError') {
    return ApiResponse.error(res, 'Validation error', 400, err.errors);
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    return ApiResponse.error(res, 'Invalid or expired token', 401);
  }

  // Default error
  return ApiResponse.error(
    res,
    err.message || 'Internal server error',
    err.statusCode || 500
  );
};

const notFoundHandler = (req, res) => {
  return ApiResponse.error(res, `Route ${req.originalUrl} not found`, 404);
};

module.exports = { errorHandler, notFoundHandler };
