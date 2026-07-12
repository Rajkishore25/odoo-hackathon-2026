const fuelLogService = require('../services/fuelLog.service');
const ApiResponse = require('../utils/response');

class FuelLogController {
  async createFuelLog(req, res, next) {
    try {
      const fuelLog = await fuelLogService.createFuelLog(req.body, req.user.id);
      return ApiResponse.success(res, fuelLog, 'Fuel log created successfully', 201);
    } catch (error) {
      next(error);
    }
  }

  async getAllFuelLogs(req, res, next) {
    try {
      const result = await fuelLogService.getAllFuelLogs(req.query);
      return ApiResponse.paginated(res, result.fuelLogs, result.pagination, 'Fuel logs retrieved');
    } catch (error) {
      next(error);
    }
  }

  async getFuelLogById(req, res, next) {
    try {
      const fuelLog = await fuelLogService.getFuelLogById(req.params.id);
      return ApiResponse.success(res, fuelLog, 'Fuel log retrieved');
    } catch (error) {
      next(error);
    }
  }

  async updateFuelLog(req, res, next) {
    try {
      const fuelLog = await fuelLogService.updateFuelLog(req.params.id, req.body, req.user.id);
      return ApiResponse.success(res, fuelLog, 'Fuel log updated successfully');
    } catch (error) {
      next(error);
    }
  }

  async deleteFuelLog(req, res, next) {
    try {
      await fuelLogService.deleteFuelLog(req.params.id, req.user.id);
      return ApiResponse.success(res, null, 'Fuel log deleted successfully');
    } catch (error) {
      next(error);
    }
  }

  async getFuelSummary(req, res, next) {
    try {
      const { vehicleId, startDate, endDate } = req.query;
      const summary = await fuelLogService.getFuelSummary(vehicleId, startDate, endDate);
      return ApiResponse.success(res, summary, 'Fuel summary retrieved');
    } catch (error) {
      next(error);
    }
  }

  async getVehicleFuelHistory(req, res, next) {
    try {
      const { vehicleId } = req.params;
      const limit = parseInt(req.query.limit) || 10;
      const fuelLogs = await fuelLogService.getVehicleFuelHistory(vehicleId, limit);
      return ApiResponse.success(res, fuelLogs, 'Vehicle fuel history retrieved');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new FuelLogController();
