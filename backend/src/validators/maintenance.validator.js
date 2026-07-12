const { z } = require('zod');

const createMaintenanceSchema = z.object({
  vehicleId: z.string().uuid('Invalid vehicle ID'),
  type: z.string().min(1, 'Maintenance type is required'),
  description: z.string().optional(),
  parts: z.string().optional(),
  cost: z.number().nonnegative().optional(),
  mechanic: z.string().optional(),
  scheduledDate: z.string().datetime('Invalid date format'),
  dueDate: z.string().datetime().optional(),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH']).optional(),
});

const updateMaintenanceSchema = z.object({
  type: z.string().optional(),
  description: z.string().optional(),
  parts: z.string().optional(),
  cost: z.number().nonnegative().optional(),
  mechanic: z.string().optional(),
  status: z.enum(['SCHEDULED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED']).optional(),
  scheduledDate: z.string().datetime().optional(),
  completedDate: z.string().datetime().optional(),
  dueDate: z.string().datetime().optional(),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH']).optional(),
});

module.exports = {
  createMaintenanceSchema,
  updateMaintenanceSchema,
};
