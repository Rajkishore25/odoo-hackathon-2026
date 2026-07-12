const { z } = require('zod');

const createVehicleSchema = z.object({
  registrationNumber: z.string().min(1, 'Registration number is required'),
  model: z.string().min(1, 'Model is required'),
  year: z.number().int().min(1900).max(new Date().getFullYear() + 1),
  capacity: z.number().positive('Capacity must be positive'),
  mileage: z.number().nonnegative().optional(),
  lastServiceDate: z.string().datetime().optional(),
  insuranceExpiry: z.string().datetime().optional(),
});

const updateVehicleSchema = z.object({
  registrationNumber: z.string().optional(),
  model: z.string().optional(),
  year: z.number().int().min(1900).max(new Date().getFullYear() + 1).optional(),
  capacity: z.number().positive().optional(),
  status: z.enum(['AVAILABLE', 'ON_TRIP', 'MAINTENANCE', 'RETIRED']).optional(),
  mileage: z.number().nonnegative().optional(),
  lastServiceDate: z.string().datetime().optional(),
  insuranceExpiry: z.string().datetime().optional(),
});

module.exports = {
  createVehicleSchema,
  updateVehicleSchema,
};
