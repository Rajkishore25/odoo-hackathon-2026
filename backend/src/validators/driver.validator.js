const { z } = require('zod');

const createDriverSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 characters'),
  licenseNumber: z.string().min(1, 'License number is required'),
  licenseExpiry: z.string().datetime('Invalid date format'),
  address: z.string().optional(),
  safetyScore: z.number().min(0).max(5).optional(),
});

const updateDriverSchema = z.object({
  name: z.string().min(2).optional(),
  email: z.string().email().optional(),
  phone: z.string().min(10).optional(),
  licenseNumber: z.string().optional(),
  licenseExpiry: z.string().datetime().optional(),
  address: z.string().optional(),
  safetyScore: z.number().min(0).max(5).optional(),
  status: z.enum(['AVAILABLE', 'ON_TRIP', 'OFF_DUTY', 'SUSPENDED']).optional(),
});

module.exports = {
  createDriverSchema,
  updateDriverSchema,
};
