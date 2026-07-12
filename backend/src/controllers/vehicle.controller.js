const vehicleService = require('../services/vehicle.service');
const ApiResponse = require('../utils/response');

class VehicleController {
  async createVehicle(req, res, next) {
    try {
      const vehicle = await vehicleService.createVehicle(req.body, req.user.id);
      return ApiResponse.success(res, vehicle, 'Vehicle created successfully', 201);
    } catch (error) {
      next(error);
    }
  }

  async getAllVehicles(req, res, next) {
    try {
      const result = await vehicleService.getAllVehicles(req.query);
      return ApiResponse.paginated(res, result.vehicles, result.pagination, 'Vehicles retrieved successfully');
    } catch (error) {
      next(error);
    }
  }

  async getVehicleById(req, res, next) {
    try {
      const vehicle = await vehicleService.getVehicleById(req.params.id);
      return ApiResponse.success(res, vehicle, 'Vehicle retrieved successfully');
    } catch (error) {
      next(error);
    }
  }

  async updateVehicle(req, res, next) {
    try {
      const vehicle = await vehicleService.updateVehicle(req.params.id, req.body, req.user.id);
      return ApiResponse.success(res, vehicle, 'Vehicle updated successfully');
    } catch (error) {
      next(error);
    }
  }

  async deleteVehicle(req, res, next) {
    try {
      await vehicleService.deleteVehicle(req.params.id, req.user.id);
      return ApiResponse.success(res, null, 'Vehicle deleted successfully');
    } catch (error) {
      next(error);
    }
  }

  async searchVehicles(req, res, next) {
    try {
      const vehicles = await vehicleService.searchVehicles(req.query.q || '');
      return ApiResponse.success(res, vehicles, 'Search results retrieved');
    } catch (error) {
      next(error);
    }
  }

  async getAvailableVehicles(req, res, next) {
    try {
      const vehicles = await vehicleService.getAvailableVehicles();
      return ApiResponse.success(res, vehicles, 'Available vehicles retrieved');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new VehicleController();
