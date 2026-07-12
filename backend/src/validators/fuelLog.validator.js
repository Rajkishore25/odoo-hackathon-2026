const { z } = require('zod');

const createFuelLogSchema = z.object({
  tripId: z.string().uuid().optional(),
  vehicleId: z.string().min(1, 'Vehicle ID is required'),
  quantity: z.number().positive('Quantity must be positive'),
  cost: z.number().positive('Cost must be positive'),
  mileage: z.number().nonnegative('Mileage cannot be negative'),
  distance: z.number().positive().optional(),
  fuelType: z.string().optional(),
  location: z.string().optional(),
  filledAt: z.string().datetime().optional(),
});

const updateFuelLogSchema = z.object({
  quantity: z.number().positive().optional(),
  cost: z.number().positive().optional(),
  mileage: z.number().nonnegative().optional(),
  distance: z.number().positive().optional(),
  fuelType: z.string().optional(),
  location: z.string().optional(),
  filledAt: z.string().datetime().optional(),
});

module.exports = {
  createFuelLogSchema,
  updateFuelLogSchema,
};
