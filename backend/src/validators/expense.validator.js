const { z } = require('zod');

const createExpenseSchema = z.object({
  tripId: z.string().uuid().optional(),
  vehicleId: z.string().min(1, 'Vehicle ID is required'),
  category: z.enum(['FUEL', 'REPAIR', 'INSURANCE', 'SALARY', 'MISCELLANEOUS']),
  amount: z.number().positive('Amount must be positive'),
  description: z.string().optional(),
  receiptUrl: z.string().url().optional(),
  date: z.string().datetime().optional(),
});

const updateExpenseSchema = z.object({
  category: z.enum(['FUEL', 'REPAIR', 'INSURANCE', 'SALARY', 'MISCELLANEOUS']).optional(),
  amount: z.number().positive().optional(),
  description: z.string().optional(),
  receiptUrl: z.string().url().optional(),
  date: z.string().datetime().optional(),
});

module.exports = {
  createExpenseSchema,
  updateExpenseSchema,
};
