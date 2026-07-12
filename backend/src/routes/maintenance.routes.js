const express = require('express');
const router = express.Router();
const maintenanceController = require('../controllers/maintenance.controller');
const { authenticate, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { createMaintenanceSchema, updateMaintenanceSchema } = require('../validators/maintenance.validator');

router.use(authenticate);

router.post(
  '/',
  authorize('ADMIN', 'FLEET_MANAGER'),
  validate(createMaintenanceSchema),
  maintenanceController.createMaintenance
);

router.get('/', maintenanceController.getAllMaintenance);
router.get('/upcoming', maintenanceController.getUpcomingMaintenance);
router.get('/:id', maintenanceController.getMaintenanceById);

router.put(
  '/:id',
  authorize('ADMIN', 'FLEET_MANAGER'),
  validate(updateMaintenanceSchema),
  maintenanceController.updateMaintenance
);

router.post(
  '/:id/complete',
  authorize('ADMIN', 'FLEET_MANAGER'),
  maintenanceController.completeMaintenance
);

router.delete(
  '/:id',
  authorize('ADMIN', 'FLEET_MANAGER'),
  maintenanceController.deleteMaintenance
);

module.exports = router;
