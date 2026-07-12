const { z } = require('zod');

const createTripSchema = z.object({
  vehicleId: z.string().uuid('Invalid vehicle ID'),
  driverId: z.string().uuid('Invalid driver ID'),
  origin: z.string().min(1, 'Origin is required'),
  destination: z.string().min(1, 'Destination is required'),
  cargoWeight: z.number().positive('Cargo weight must be positive'),
  distance: z.number().positive().optional(),
  scheduledDate: z.string().datetime('Invalid date format'),
  notes: z.string().optional(),
});

const updateTripSchema = z.object({
  vehicleId: z.string().uuid('Invalid vehicle ID').optional(),
  driverId: z.string().uuid('Invalid driver ID').optional(),
  origin: z.string().optional(),
  destination: z.string().optional(),
  cargoWeight: z.number().positive().optional(),
  distance: z.number().positive().optional(),
  scheduledDate: z.string().datetime().optional(),
  notes: z.string().optional(),
});

const dispatchTripSchema = z.object({
  tripId: z.string().uuid('Invalid trip ID'),
});

const completeTripSchema = z.object({
  tripId: z.string().uuid('Invalid trip ID'),
});

const cancelTripSchema = z.object({
  tripId: z.string().uuid('Invalid trip ID'),
});

module.exports = {
  createTripSchema,
  updateTripSchema,
  dispatchTripSchema,
  completeTripSchema,
  cancelTripSchema,
};
