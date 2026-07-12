const express = require('express');
const router = express.Router();
const fuelLogController = require('../controllers/fuelLog.controller');
const { authenticate, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { createFuelLogSchema, updateFuelLogSchema } = require('../validators/fuelLog.validator');

router.use(authenticate);

router.post(
  '/',
  authorize('ADMIN', 'FLEET_MANAGER', 'DISPATCHER'),
  validate(createFuelLogSchema),
  fuelLogController.createFuelLog
);

router.get('/', fuelLogController.getAllFuelLogs);
router.get('/summary', fuelLogController.getFuelSummary);
router.get('/vehicle/:vehicleId', fuelLogController.getVehicleFuelHistory);
router.get('/:id', fuelLogController.getFuelLogById);

router.put(
  '/:id',
  authorize('ADMIN', 'FLEET_MANAGER', 'DISPATCHER'),
  validate(updateFuelLogSchema),
  fuelLogController.updateFuelLog
);

router.delete(
  '/:id',
  authorize('ADMIN', 'FLEET_MANAGER'),
  fuelLogController.deleteFuelLog
);

module.exports = router;
