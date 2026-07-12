const express = require('express');
const router = express.Router();
const driverController = require('../controllers/driver.controller');
const { authenticate, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { createDriverSchema, updateDriverSchema } = require('../validators/driver.validator');

router.use(authenticate);

router.post(
  '/',
  authorize('ADMIN', 'FLEET_MANAGER'),
  validate(createDriverSchema),
  driverController.createDriver
);

router.get('/', driverController.getAllDrivers);
router.get('/search', driverController.searchDrivers);
router.get('/available', driverController.getAvailableDrivers);
router.get('/expiring-licenses', driverController.getExpiringLicenses);
router.get('/:id', driverController.getDriverById);

router.put(
  '/:id',
  authorize('ADMIN', 'FLEET_MANAGER'),
  validate(updateDriverSchema),
  driverController.updateDriver
);

router.delete(
  '/:id',
  authorize('ADMIN', 'FLEET_MANAGER'),
  driverController.deleteDriver
);

module.exports = router;
