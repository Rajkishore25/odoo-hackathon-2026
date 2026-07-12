const express = require('express');
const router = express.Router();
const tripController = require('../controllers/trip.controller');
const { authenticate, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { createTripSchema, updateTripSchema } = require('../validators/trip.validator');

router.use(authenticate);

router.post(
  '/',
  authorize('ADMIN', 'FLEET_MANAGER', 'DISPATCHER'),
  validate(createTripSchema),
  tripController.createTrip
);

router.post(
  '/:id/dispatch',
  authorize('ADMIN', 'DISPATCHER'),
  tripController.dispatchTrip
);

router.post(
  '/:id/complete',
  authorize('ADMIN', 'DISPATCHER'),
  tripController.completeTrip
);

router.post(
  '/:id/cancel',
  authorize('ADMIN', 'DISPATCHER'),
  tripController.cancelTrip
);

router.get('/', tripController.getAllTrips);
router.get('/history', tripController.getTripHistory);
router.get('/:id', tripController.getTripById);

router.put(
  '/:id',
  authorize('ADMIN', 'FLEET_MANAGER', 'DISPATCHER'),
  validate(updateTripSchema),
  tripController.updateTrip
);

module.exports = router;
