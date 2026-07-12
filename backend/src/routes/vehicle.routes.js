const express = require('express');
const router = express.Router();
const vehicleController = require('../controllers/vehicle.controller');
const { authenticate, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { createVehicleSchema, updateVehicleSchema } = require('../validators/vehicle.validator');

router.use(authenticate);

router.post(
  '/',
  authorize('ADMIN', 'FLEET_MANAGER'),
  validate(createVehicleSchema),
  vehicleController.createVehicle
);

router.get('/', vehicleController.getAllVehicles);
router.get('/search', vehicleController.searchVehicles);
router.get('/available', vehicleController.getAvailableVehicles);
router.get('/:id', vehicleController.getVehicleById);

router.put(
  '/:id',
  authorize('ADMIN', 'FLEET_MANAGER'),
  validate(updateVehicleSchema),
  vehicleController.updateVehicle
);

router.delete(
  '/:id',
  authorize('ADMIN', 'FLEET_MANAGER'),
  vehicleController.deleteVehicle
);

module.exports = router;
