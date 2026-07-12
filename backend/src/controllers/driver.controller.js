const driverService = require('../services/driver.service');
const ApiResponse = require('../utils/response');

class DriverController {
  async createDriver(req, res, next) {
    try {
      const driver = await driverService.createDriver(req.body, req.user.id);
      return ApiResponse.success(res, driver, 'Driver created successfully', 201);
    } catch (error) {
      next(error);
    }
  }

  async getAllDrivers(req, res, next) {
    try {
      const result = await driverService.getAllDrivers(req.query);
      return ApiResponse.paginated(res, result.drivers, result.pagination, 'Drivers retrieved successfully');
    } catch (error) {
      next(error);
    }
  }

  async getDriverById(req, res, next) {
    try {
      const driver = await driverService.getDriverById(req.params.id);
      return ApiResponse.success(res, driver, 'Driver retrieved successfully');
    } catch (error) {
      next(error);
    }
  }

  async updateDriver(req, res, next) {
    try {
      const driver = await driverService.updateDriver(req.params.id, req.body, req.user.id);
      return ApiResponse.success(res, driver, 'Driver updated successfully');
    } catch (error) {
      next(error);
    }
  }

  async deleteDriver(req, res, next) {
    try {
      await driverService.deleteDriver(req.params.id, req.user.id);
      return ApiResponse.success(res, null, 'Driver deleted successfully');
    } catch (error) {
      next(error);
    }
  }

  async searchDrivers(req, res, next) {
    try {
      const drivers = await driverService.searchDrivers(req.query.q || '');
      return ApiResponse.success(res, drivers, 'Search results retrieved');
    } catch (error) {
      next(error);
    }
  }

  async getAvailableDrivers(req, res, next) {
    try {
      const drivers = await driverService.getAvailableDrivers();
      return ApiResponse.success(res, drivers, 'Available drivers retrieved');
    } catch (error) {
      next(error);
    }
  }

  async getExpiringLicenses(req, res, next) {
    try {
      const days = parseInt(req.query.days) || 30;
      const drivers = await driverService.getExpiringLicenses(days);
      return ApiResponse.success(res, drivers, 'Expiring licenses retrieved');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new DriverController();
