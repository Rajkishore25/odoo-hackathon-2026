const tripService = require('../services/trip.service');
const ApiResponse = require('../utils/response');

class TripController {
  async createTrip(req, res, next) {
    try {
      const trip = await tripService.createTrip(req.body, req.user.id);
      return ApiResponse.success(res, trip, 'Trip created successfully', 201);
    } catch (error) {
      next(error);
    }
  }

  async dispatchTrip(req, res, next) {
    try {
      const trip = await tripService.dispatchTrip(req.params.id, req.user.id);
      return ApiResponse.success(res, trip, 'Trip dispatched successfully');
    } catch (error) {
      next(error);
    }
  }

  async completeTrip(req, res, next) {
    try {
      const trip = await tripService.completeTrip(req.params.id, req.user.id);
      return ApiResponse.success(res, trip, 'Trip completed successfully');
    } catch (error) {
      next(error);
    }
  }

  async cancelTrip(req, res, next) {
    try {
      const trip = await tripService.cancelTrip(req.params.id, req.user.id);
      return ApiResponse.success(res, trip, 'Trip cancelled successfully');
    } catch (error) {
      next(error);
    }
  }

  async getAllTrips(req, res, next) {
    try {
      const result = await tripService.getAllTrips(req.query);
      return ApiResponse.paginated(res, result.trips, result.pagination, 'Trips retrieved successfully');
    } catch (error) {
      next(error);
    }
  }

  async getTripById(req, res, next) {
    try {
      const trip = await tripService.getTripById(req.params.id);
      return ApiResponse.success(res, trip, 'Trip retrieved successfully');
    } catch (error) {
      next(error);
    }
  }

  async updateTrip(req, res, next) {
    try {
      const trip = await tripService.updateTrip(req.params.id, req.body, req.user.id);
      return ApiResponse.success(res, trip, 'Trip updated successfully');
    } catch (error) {
      next(error);
    }
  }

  async getTripHistory(req, res, next) {
    try {
      const { vehicleId, driverId } = req.query;
      const trips = await tripService.getTripHistory(vehicleId, driverId);
      return ApiResponse.success(res, trips, 'Trip history retrieved');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new TripController();
