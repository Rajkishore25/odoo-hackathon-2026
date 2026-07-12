const { prisma } = require('../config/database');
const { getPagination, getPaginationMeta } = require('../utils/pagination');

class FuelLogService {
  async createFuelLog(data, userId) {
    const pricePerUnit = data.cost / data.quantity;
    const efficiency = data.distance ? data.quantity / data.distance : null;

    const fuelLog = await prisma.fuelLog.create({
      data: {
        ...data,
        pricePerUnit,
        efficiency,
        filledAt: data.filledAt ? new Date(data.filledAt) : new Date(),
      },
    });

    await prisma.activityLog.create({
      data: {
        userId,
        action: 'CREATE',
        entity: 'FUEL_LOG',
        entityId: fuelLog.id,
        details: `Added fuel log: ${data.quantity}L for $${data.cost}`,
      },
    });

    return fuelLog;
  }

  async getAllFuelLogs(query) {
    const { page, limit, skip } = getPagination(query);
    const { vehicleId, tripId, startDate, endDate, sortBy = 'filledAt', order = 'desc' } = query;

    const where = {
      ...(vehicleId && { vehicleId }),
      ...(tripId && { tripId }),
      ...(startDate && endDate && {
        filledAt: {
          gte: new Date(startDate),
          lte: new Date(endDate),
        },
      }),
    };

    const [fuelLogs, total] = await Promise.all([
      prisma.fuelLog.findMany({
        where,
        skip,
        take: limit,
        orderBy: { [sortBy]: order },
        include: {
          trip: {
            select: {
              id: true,
              origin: true,
              destination: true,
            },
          },
        },
      }),
      prisma.fuelLog.count({ where }),
    ]);

    const pagination = getPaginationMeta(total, page, limit);

    return { fuelLogs, pagination };
  }

  async getFuelLogById(id) {
    const fuelLog = await prisma.fuelLog.findUnique({
      where: { id },
      include: {
        trip: {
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
        },
      },
    });

    if (!fuelLog) {
      throw new Error('Fuel log not found');
    }

    return fuelLog;
  }

  async updateFuelLog(id, data, userId) {
    if (data.filledAt) {
      data.filledAt = new Date(data.filledAt);
    }

    if (data.cost && data.quantity) {
      data.pricePerUnit = data.cost / data.quantity;
    }

    if (data.distance && data.quantity) {
      data.efficiency = data.quantity / data.distance;
    }

    const fuelLog = await prisma.fuelLog.update({
      where: { id },
      data: {
        ...data,
        updatedAt: new Date(),
      },
    });

    await prisma.activityLog.create({
      data: {
        userId,
        action: 'UPDATE',
        entity: 'FUEL_LOG',
        entityId: fuelLog.id,
        details: `Updated fuel log`,
      },
    });

    return fuelLog;
  }

  async deleteFuelLog(id, userId) {
    const fuelLog = await prisma.fuelLog.findUnique({ where: { id } });

    if (!fuelLog) {
      throw new Error('Fuel log not found');
    }

    await prisma.fuelLog.delete({
      where: { id },
    });

    await prisma.activityLog.create({
      data: {
        userId,
        action: 'DELETE',
        entity: 'FUEL_LOG',
        entityId: id,
        details: `Deleted fuel log`,
      },
    });
  }

  async getFuelSummary(vehicleId, startDate, endDate) {
    const where = {
      ...(vehicleId && { vehicleId }),
      filledAt: {
        gte: new Date(startDate),
        lte: new Date(endDate),
      },
    };

    const summary = await prisma.fuelLog.aggregate({
      where,
      _sum: {
        quantity: true,
        cost: true,
        distance: true,
      },
      _avg: {
        efficiency: true,
        pricePerUnit: true,
      },
      _count: true,
    });

    return {
      totalQuantity: summary._sum.quantity || 0,
      totalCost: summary._sum.cost || 0,
      totalDistance: summary._sum.distance || 0,
      avgEfficiency: summary._avg.efficiency || 0,
      avgPricePerUnit: summary._avg.pricePerUnit || 0,
      fillUps: summary._count,
    };
  }

  async getVehicleFuelHistory(vehicleId, limit = 10) {
    const fuelLogs = await prisma.fuelLog.findMany({
      where: { vehicleId },
      orderBy: { filledAt: 'desc' },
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

    return fuelLogs;
  }
}

module.exports = new FuelLogService();
