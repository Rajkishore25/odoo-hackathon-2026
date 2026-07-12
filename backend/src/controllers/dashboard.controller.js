const dashboardService = require('../services/dashboard.service');
const ApiResponse = require('../utils/response');

class DashboardController {
  async getDashboardSummary(req, res, next) {
    try {
      const summary = await dashboardService.getDashboardSummary();
      return ApiResponse.success(res, summary, 'Dashboard summary retrieved');
    } catch (error) {
      next(error);
    }
  }

  async getTodayTrips(req, res, next) {
    try {
      const trips = await dashboardService.getTodayTrips();
      return ApiResponse.success(res, trips, "Today's trips retrieved");
    } catch (error) {
      next(error);
    }
  }

  async getUpcomingMaintenance(req, res, next) {
    try {
      const days = parseInt(req.query.days) || 7;
      const maintenance = await dashboardService.getUpcomingMaintenance(days);
      return ApiResponse.success(res, maintenance, 'Upcoming maintenance retrieved');
    } catch (error) {
      next(error);
    }
  }

  async getRecentActivities(req, res, next) {
    try {
      const limit = parseInt(req.query.limit) || 10;
      const activities = await dashboardService.getRecentActivities(limit);
      return ApiResponse.success(res, activities, 'Recent activities retrieved');
    } catch (error) {
      next(error);
    }
  }

  async getLatestExpenses(req, res, next) {
    try {
      const limit = parseInt(req.query.limit) || 5;
      const expenses = await dashboardService.getLatestExpenses(limit);
      return ApiResponse.success(res, expenses, 'Latest expenses retrieved');
    } catch (error) {
      next(error);
    }
  }

  async getLatestFuelLogs(req, res, next) {
    try {
      const limit = parseInt(req.query.limit) || 5;
      const fuelLogs = await dashboardService.getLatestFuelLogs(limit);
      return ApiResponse.success(res, fuelLogs, 'Latest fuel logs retrieved');
    } catch (error) {
      next(error);
    }
  }

  async getTopDrivers(req, res, next) {
    try {
      const limit = parseInt(req.query.limit) || 5;
      const drivers = await dashboardService.getTopDrivers(limit);
      return ApiResponse.success(res, drivers, 'Top drivers retrieved');
    } catch (error) {
      next(error);
    }
  }

  async getTopVehicles(req, res, next) {
    try {
      const limit = parseInt(req.query.limit) || 5;
      const vehicles = await dashboardService.getTopVehicles(limit);
      return ApiResponse.success(res, vehicles, 'Top vehicles retrieved');
    } catch (error) {
      next(error);
    }
  }

  async getFleetUtilization(req, res, next) {
    try {
      const utilization = await dashboardService.getFleetUtilization();
      return ApiResponse.success(res, utilization, 'Fleet utilization retrieved');
    } catch (error) {
      next(error);
    }
  }

  async getMonthlyStats(req, res, next) {
    try {
      const year = parseInt(req.query.year) || new Date().getFullYear();
      const month = parseInt(req.query.month) || new Date().getMonth() + 1;
      const stats = await dashboardService.getMonthlyStats(year, month);
      return ApiResponse.success(res, stats, 'Monthly stats retrieved');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new DashboardController();
