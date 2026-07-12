const maintenanceService = require('../services/maintenance.service');
const ApiResponse = require('../utils/response');

class MaintenanceController {
  async createMaintenance(req, res, next) {
    try {
      const maintenance = await maintenanceService.createMaintenance(req.body, req.user.id);
      return ApiResponse.success(res, maintenance, 'Maintenance scheduled successfully', 201);
    } catch (error) {
      next(error);
    }
  }

  async getAllMaintenance(req, res, next) {
    try {
      const result = await maintenanceService.getAllMaintenance(req.query);
      return ApiResponse.paginated(res, result.maintenance, result.pagination, 'Maintenance records retrieved');
    } catch (error) {
      next(error);
    }
  }

  async getMaintenanceById(req, res, next) {
    try {
      const maintenance = await maintenanceService.getMaintenanceById(req.params.id);
      return ApiResponse.success(res, maintenance, 'Maintenance record retrieved');
    } catch (error) {
      next(error);
    }
  }

  async updateMaintenance(req, res, next) {
    try {
      const maintenance = await maintenanceService.updateMaintenance(req.params.id, req.body, req.user.id);
      return ApiResponse.success(res, maintenance, 'Maintenance updated successfully');
    } catch (error) {
      next(error);
    }
  }

  async completeMaintenance(req, res, next) {
    try {
      const maintenance = await maintenanceService.completeMaintenance(req.params.id, req.user.id);
      return ApiResponse.success(res, maintenance, 'Maintenance completed successfully');
    } catch (error) {
      next(error);
    }
  }

  async deleteMaintenance(req, res, next) {
    try {
      await maintenanceService.deleteMaintenance(req.params.id, req.user.id);
      return ApiResponse.success(res, null, 'Maintenance deleted successfully');
    } catch (error) {
      next(error);
    }
  }

  async getUpcomingMaintenance(req, res, next) {
    try {
      const days = parseInt(req.query.days) || 7;
      const maintenance = await maintenanceService.getUpcomingMaintenance(days);
      return ApiResponse.success(res, maintenance, 'Upcoming maintenance retrieved');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new MaintenanceController();
