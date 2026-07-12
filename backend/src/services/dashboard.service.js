const { prisma } = require('../config/database');

class DashboardService {
  async getDashboardSummary() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const [
      totalVehicles,
      availableVehicles,
      totalDrivers,
      availableDrivers,
      activeTrips,
      todayTrips,
      upcomingMaintenance,
      recentExpenses,
      recentFuelLogs,
    ] = await Promise.all([
      prisma.vehicle.count({ where: { isActive: true } }),
      prisma.vehicle.count({ where: { status: 'AVAILABLE', isActive: true } }),
      prisma.driver.count({ where: { isActive: true } }),
      prisma.driver.count({ where: { status: 'AVAILABLE', isActive: true } }),
      prisma.trip.count({ where: { status: 'IN_TRANSIT' } }),
      prisma.trip.count({
        where: {
          scheduledDate: {
            gte: today,
            lt: tomorrow,
          },
        },
      }),
      prisma.maintenance.count({
        where: {
          status: { in: ['SCHEDULED', 'IN_PROGRESS'] },
        },
      }),
      prisma.expense.aggregate({
        where: {
          date: {
            gte: today,
          },
        },
        _sum: {
          amount: true,
        },
        _count: true,
      }),
      prisma.fuelLog.aggregate({
        where: {
          filledAt: {
            gte: today,
          },
        },
        _sum: {
          cost: true,
        },
        _count: true,
      }),
    ]);

    return {
      vehicles: {
        total: totalVehicles,
        available: availableVehicles,
        onTrip: await prisma.vehicle.count({ where: { status: 'ON_TRIP' } }),
        maintenance: await prisma.vehicle.count({ where: { status: 'MAINTENANCE' } }),
      },
      drivers: {
        total: totalDrivers,
        available: availableDrivers,
        onTrip: await prisma.driver.count({ where: { status: 'ON_TRIP' } }),
      },
      trips: {
        active: activeTrips,
        today: todayTrips,
        scheduled: await prisma.trip.count({ where: { status: 'SCHEDULED' } }),
        completed: await prisma.trip.count({ where: { status: 'COMPLETED' } }),
      },
      maintenance: {
        upcoming: upcomingMaintenance,
      },
      expenses: {
        todayTotal: recentExpenses._sum.amount || 0,
        todayCount: recentExpenses._count,
      },
      fuel: {
        todayTotal: recentFuelLogs._sum.cost || 0,
        todayCount: recentFuelLogs._count,
      },
    };
  }

  async getTodayTrips() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const trips = await prisma.trip.findMany({
      where: {
        scheduledDate: {
          gte: today,
          lt: tomorrow,
        },
      },
      include: {
        vehicle: {
          select: {
            registrationNumber: true,
            model: true,
          },
        },
        driver: {
          select: {
            name: true,
          },
        },
      },
      orderBy: { scheduledDate: 'asc' },
    });

    return trips;
  }

  async getUpcomingMaintenance(days = 7) {
    const today = new Date();
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + days);

    const maintenance = await prisma.maintenance.findMany({
      where: {
        status: { in: ['SCHEDULED', 'IN_PROGRESS'] },
        scheduledDate: {
          gte: today,
          lte: futureDate,
        },
      },
      include: {
        vehicle: {
          select: {
            registrationNumber: true,
            model: true,
          },
        },
      },
      orderBy: { scheduledDate: 'asc' },
      take: 10,
    });

    return maintenance;
  }

  async getRecentActivities(limit = 10) {
    const activities = await prisma.activityLog.findMany({
      orderBy: { createdAt: 'desc' },
      take: limit,
      include: {
        user: {
          select: {
            name: true,
            email: true,
          },
        },
      },
    });

    return activities;
  }

  async getLatestExpenses(limit = 5) {
    const expenses = await prisma.expense.findMany({
      orderBy: { date: 'desc' },
      take: limit,
      include: {
        trip: {
          select: {
            id: true,
            origin: true,
            destination: true,
          },
        },
      },
    });

    return expenses;
  }

  async getLatestFuelLogs(limit = 5) {
    const fuelLogs = await prisma.fuelLog.findMany({
      orderBy: { filledAt: 'desc' },
      take: limit,
      include: {
        trip: {
          select: {
            id: true,
          },
        },
      },
    });

    return fuelLogs;
  }

  async getTopDrivers(limit = 5) {
    const drivers = await prisma.driver.findMany({
      where: {
        isActive: true,
      },
      orderBy: [
        { safetyScore: 'desc' },
        { totalTrips: 'desc' },
      ],
      take: limit,
      select: {
        id: true,
        name: true,
        licenseNumber: true,
        safetyScore: true,
        totalTrips: true,
        status: true,
      },
    });

    return drivers;
  }

  async getTopVehicles(limit = 5) {
    const vehicles = await prisma.vehicle.findMany({
      where: {
        isActive: true,
      },
      include: {
        _count: {
          select: {
            trips: true,
          },
        },
      },
      orderBy: {
        trips: {
          _count: 'desc',
        },
      },
      take: limit,
    });

    return vehicles;
  }

  async getFleetUtilization() {
    const total = await prisma.vehicle.count({ where: { isActive: true } });
    const onTrip = await prisma.vehicle.count({ where: { status: 'ON_TRIP' } });
    const maintenance = await prisma.vehicle.count({ where: { status: 'MAINTENANCE' } });
    const available = await prisma.vehicle.count({ where: { status: 'AVAILABLE' } });

    return {
      total,
      onTrip,
      maintenance,
      available,
      utilization: total > 0 ? (onTrip / total) * 100 : 0,
    };
  }

  async getMonthlyStats(year, month) {
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0, 23, 59, 59);

    const [trips, expenses, fuel] = await Promise.all([
      prisma.trip.aggregate({
        where: {
          scheduledDate: {
            gte: startDate,
            lte: endDate,
          },
          status: 'COMPLETED',
        },
        _count: true,
        _sum: {
          distance: true,
        },
      }),
      prisma.expense.aggregate({
        where: {
          date: {
            gte: startDate,
            lte: endDate,
          },
        },
        _sum: {
          amount: true,
        },
        _count: true,
      }),
      prisma.fuelLog.aggregate({
        where: {
          filledAt: {
            gte: startDate,
            lte: endDate,
          },
        },
        _sum: {
          cost: true,
          quantity: true,
        },
        _count: true,
      }),
    ]);

    return {
      trips: {
        count: trips._count,
        totalDistance: trips._sum.distance || 0,
      },
      expenses: {
        count: expenses._count,
        total: expenses._sum.amount || 0,
      },
      fuel: {
        count: fuel._count,
        totalCost: fuel._sum.cost || 0,
        totalQuantity: fuel._sum.quantity || 0,
      },
    };
  }
}

module.exports = new DashboardService();
