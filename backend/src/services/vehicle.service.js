const { prisma } = require('../config/database');
const { getPagination, getPaginationMeta } = require('../utils/pagination');

class VehicleService {
  async createVehicle(data, userId) {
    const vehicle = await prisma.vehicle.create({
      data,
    });

    await prisma.activityLog.create({
      data: {
        userId,
        action: 'CREATE',
        entity: 'VEHICLE',
        entityId: vehicle.id,
        details: `Created vehicle ${vehicle.registrationNumber}`,
      },
    });

    return vehicle;
  }

  async getAllVehicles(query) {
    const { page, limit, skip } = getPagination(query);
    const { search, status, sortBy = 'createdAt', order = 'desc' } = query;

    const where = {
      isActive: true,
      ...(search && {
        OR: [
          { registrationNumber: { contains: search, mode: 'insensitive' } },
          { model: { contains: search, mode: 'insensitive' } },
        ],
      }),
      ...(status && { status }),
    };

    const [vehicles, total] = await Promise.all([
      prisma.vehicle.findMany({
        where,
        skip,
        take: limit,
        orderBy: { [sortBy]: order },
        include: {
          _count: {
            select: {
              trips: true,
              maintenanceRecords: true,
            },
          },
        },
      }),
      prisma.vehicle.count({ where }),
    ]);

    const pagination = getPaginationMeta(total, page, limit);

    return { vehicles, pagination };
  }

  async getVehicleById(id) {
    const vehicle = await prisma.vehicle.findUnique({
      where: { id },
      include: {
        trips: {
          where: { status: 'IN_TRANSIT' },
          include: {
            driver: {
              select: {
                id: true,
                name: true,
                licenseNumber: true,
              },
            },
          },
        },
        maintenanceRecords: {
          where: { status: { in: ['SCHEDULED', 'IN_PROGRESS'] } },
          orderBy: { scheduledDate: 'asc' },
          take: 5,
        },
        _count: {
          select: {
            trips: true,
            maintenanceRecords: true,
          },
        },
      },
    });

    if (!vehicle || !vehicle.isActive) {
      throw new Error('Vehicle not found');
    }

    return vehicle;
  }

  async updateVehicle(id, data, userId) {
    const vehicle = await prisma.vehicle.update({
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
        entity: 'VEHICLE',
        entityId: vehicle.id,
        details: `Updated vehicle ${vehicle.registrationNumber}`,
      },
    });

    return vehicle;
  }

  async deleteVehicle(id, userId) {
    const activeTrips = await prisma.trip.count({
      where: {
        vehicleId: id,
        status: { in: ['SCHEDULED', 'IN_TRANSIT'] },
      },
    });

    if (activeTrips > 0) {
      throw new Error('Cannot delete vehicle with active trips');
    }

    const vehicle = await prisma.vehicle.update({
      where: { id },
      data: { isActive: false },
    });

    await prisma.activityLog.create({
      data: {
        userId,
        action: 'DELETE',
        entity: 'VEHICLE',
        entityId: vehicle.id,
        details: `Deleted vehicle ${vehicle.registrationNumber}`,
      },
    });

    return vehicle;
  }

  async searchVehicles(searchTerm) {
    const vehicles = await prisma.vehicle.findMany({
      where: {
        isActive: true,
        OR: [
          { registrationNumber: { contains: searchTerm, mode: 'insensitive' } },
          { model: { contains: searchTerm, mode: 'insensitive' } },
        ],
      },
      take: 10,
      select: {
        id: true,
        registrationNumber: true,
        model: true,
        status: true,
      },
    });

    return vehicles;
  }

  async getAvailableVehicles() {
    const vehicles = await prisma.vehicle.findMany({
      where: {
        isActive: true,
        status: 'AVAILABLE',
      },
      select: {
        id: true,
        registrationNumber: true,
        model: true,
        capacity: true,
      },
      orderBy: { registrationNumber: 'asc' },
    });

    return vehicles;
  }
}

module.exports = new VehicleService();
