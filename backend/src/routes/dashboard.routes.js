const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboard.controller');
const { authenticate } = require('../middleware/auth');

router.use(authenticate);

router.get('/summary', dashboardController.getDashboardSummary);
router.get('/today-trips', dashboardController.getTodayTrips);
router.get('/upcoming-maintenance', dashboardController.getUpcomingMaintenance);
router.get('/recent-activities', dashboardController.getRecentActivities);
router.get('/latest-expenses', dashboardController.getLatestExpenses);
router.get('/latest-fuel-logs', dashboardController.getLatestFuelLogs);
router.get('/top-drivers', dashboardController.getTopDrivers);
router.get('/top-vehicles', dashboardController.getTopVehicles);
router.get('/fleet-utilization', dashboardController.getFleetUtilization);
router.get('/monthly-stats', dashboardController.getMonthlyStats);

module.exports = router;
