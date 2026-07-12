const { prisma } = require('../config/database');
const { getPagination, getPaginationMeta } = require('../utils/pagination');

class MaintenanceService {
  async createMaintenance(data, userId) {
    const vehicle = await prisma.vehicle.findUnique({
      where: { id: data.vehicleId },
    });

    if (!vehicle || !vehicle.isActive) {
      throw new Error('Vehicle not found');
    }

    const maintenance = await prisma.maintenance.create({
      data: {
        ...data,
        scheduledDate: new Date(data.scheduledDate),
        dueDate: data.dueDate ? new Date(data.dueDate) : null,
      },
      include: {
        vehicle: {
          select: {
            id: true,
            registrationNumber: true,
            model: true,
          },
        },
      },
    });

    if (data.priority === 'HIGH' || maintenance.status === 'IN_PROGRESS') {
      await prisma.vehicle.update({
        where: { id: data.vehicleId },
        data: { status: 'MAINTENANCE' },
      });
    }

    await prisma.activityLog.create({
      data: {
        userId,
        action: 'CREATE',
        entity: 'MAINTENANCE',
        entityId: maintenance.id,
        details: `Scheduled maintenance for ${vehicle.registrationNumber}`,
      },
    });

    return maintenance;
  }

  async getAllMaintenance(query) {
    const { page, limit, skip } = getPagination(query);
    const { search, status, vehicleId, priority, sortBy = 'scheduledDate', order = 'desc' } = query;

    const where = {
      ...(search && {
        OR: [
          { type: { contains: search, mode: 'insensitive' } },
          { vehicle: { registrationNumber: { contains: search, mode: 'insensitive' } } },
        ],
      }),
      ...(status && { status }),
      ...(vehicleId && { vehicleId }),
      ...(priority && { priority }),
    };

    const [maintenance, total] = await Promise.all([
      prisma.maintenance.findMany({
        where,
        skip,
        take: limit,
        orderBy: { [sortBy]: order },
        include: {
          vehicle: {
            select: {
              id: true,
              registrationNumber: true,
              model: true,
              status: true,
            },
          },
        },
      }),
      prisma.maintenance.count({ where }),
    ]);

    const pagination = getPaginationMeta(total, page, limit);

    return { maintenance, pagination };
  }

  async getMaintenanceById(id) {
    const maintenance = await prisma.maintenance.findUnique({
      where: { id },
      include: {
        vehicle: true,
      },
    });

    if (!maintenance) {
      throw new Error('Maintenance record not found');
    }

    return maintenance;
  }

  async updateMaintenance(id, data, userId) {
    if (data.scheduledDate) {
      data.scheduledDate = new Date(data.scheduledDate);
    }
    if (data.completedDate) {
      data.completedDate = new Date(data.completedDate);
    }
    if (data.dueDate) {
      data.dueDate = new Date(data.dueDate);
    }

    const maintenance = await prisma.maintenance.update({
      where: { id },
      data: {
        ...data,
        updatedAt: new Date(),
      },
      include: {
        vehicle: true,
      },
    });

    await prisma.activityLog.create({
      data: {
        userId,
        action: 'UPDATE',
        entity: 'MAINTENANCE',
        entityId: maintenance.id,
        details: `Updated maintenance for ${maintenance.vehicle.registrationNumber}`,
      },
    });

    return maintenance;
  }

  async completeMaintenance(id, userId) {
    const maintenance = await prisma.maintenance.findUnique({
      where: { id },
      include: { vehicle: true },
    });

    if (!maintenance || maintenance.status === 'COMPLETED') {
      throw new Error('Maintenance cannot be completed');
    }

    const [updatedMaintenance] = await prisma.$transaction([
      prisma.maintenance.update({
        where: { id },
        data: {
          status: 'COMPLETED',
          completedDate: new Date(),
        },
        include: {
          vehicle: true,
        },
      }),
      prisma.vehicle.update({
        where: { id: maintenance.vehicleId },
        data: {
          status: 'AVAILABLE',
          lastServiceDate: new Date(),
        },
      }),
    ]);

    await prisma.activityLog.create({
      data: {
        userId,
        action: 'COMPLETE',
        entity: 'MAINTENANCE',
        entityId: maintenance.id,
        details: `Completed maintenance for ${maintenance.vehicle.registrationNumber}`,
      },
    });

    return updatedMaintenance;
  }

  async deleteMaintenance(id, userId) {
    const maintenance = await prisma.maintenance.findUnique({
      where: { id },
      include: { vehicle: true },
    });

    if (!maintenance) {
      throw new Error('Maintenance record not found');
    }

    await prisma.maintenance.delete({
      where: { id },
    });

    await prisma.activityLog.create({
      data: {
        userId,
        action: 'DELETE',
        entity: 'MAINTENANCE',
        entityId: id,
        details: `Deleted maintenance for ${maintenance.vehicle.registrationNumber}`,
      },
    });
  }

  async getUpcomingMaintenance(days = 7) {
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + days);

    const maintenance = await prisma.maintenance.findMany({
      where: {
        status: { in: ['SCHEDULED', 'IN_PROGRESS'] },
        scheduledDate: {
          gte: new Date(),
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
    });

    return maintenance;
  }
}

module.exports = new MaintenanceService();
