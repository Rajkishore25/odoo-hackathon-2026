const ApiResponse = require('../utils/response');

const validate = (schema) => {
  return async (req, res, next) => {
    try {
      await schema.parseAsync(req.body);
      next();
    } catch (error) {
      const errors = error.errors.map((err) => ({
        field: err.path.join('.'),
        message: err.message,
      }));
      return ApiResponse.error(res, 'Validation failed', 400, errors);
    }
  };
};

module.exports = validate;
