const { prisma } = require('../config/database');
const { getPagination, getPaginationMeta } = require('../utils/pagination');

class DriverService {
  async createDriver(data, userId) {
    const licenseExpiry = new Date(data.licenseExpiry);
    const today = new Date();

    if (licenseExpiry <= today) {
      throw new Error('License has already expired');
    }

    const driver = await prisma.driver.create({
      data: {
        ...data,
        licenseExpiry,
      },
    });

    await prisma.activityLog.create({
      data: {
        userId,
        action: 'CREATE',
        entity: 'DRIVER',
        entityId: driver.id,
        details: `Created driver ${driver.name}`,
      },
    });

    return driver;
  }

  async getAllDrivers(query) {
    const { page, limit, skip } = getPagination(query);
    const { search, status, sortBy = 'createdAt', order = 'desc' } = query;

    const where = {
      isActive: true,
      ...(search && {
        OR: [
          { name: { contains: search, mode: 'insensitive' } },
          { email: { contains: search, mode: 'insensitive' } },
          { licenseNumber: { contains: search, mode: 'insensitive' } },
        ],
      }),
      ...(status && { status }),
    };

    const [drivers, total] = await Promise.all([
      prisma.driver.findMany({
        where,
        skip,
        take: limit,
        orderBy: { [sortBy]: order },
        include: {
          _count: {
            select: {
              trips: true,
            },
          },
        },
      }),
      prisma.driver.count({ where }),
    ]);

    const pagination = getPaginationMeta(total, page, limit);

    return { drivers, pagination };
  }

  async getDriverById(id) {
    const driver = await prisma.driver.findUnique({
      where: { id },
      include: {
        trips: {
          where: { status: { in: ['SCHEDULED', 'IN_TRANSIT'] } },
          include: {
            vehicle: {
              select: {
                id: true,
                registrationNumber: true,
                model: true,
              },
            },
          },
          orderBy: { scheduledDate: 'desc' },
          take: 5,
        },
        _count: {
          select: {
            trips: true,
          },
        },
      },
    });

    if (!driver || !driver.isActive) {
      throw new Error('Driver not found');
    }

    return driver;
  }

  async updateDriver(id, data, userId) {
    if (data.licenseExpiry) {
      const licenseExpiry = new Date(data.licenseExpiry);
      const today = new Date();

      if (licenseExpiry <= today) {
        throw new Error('License expiry date must be in the future');
      }
      data.licenseExpiry = licenseExpiry;
    }

    const driver = await prisma.driver.update({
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
        entity: 'DRIVER',
        entityId: driver.id,
        details: `Updated driver ${driver.name}`,
      },
    });

    return driver;
  }

  async deleteDriver(id, userId) {
    const activeTrips = await prisma.trip.count({
      where: {
        driverId: id,
        status: { in: ['SCHEDULED', 'IN_TRANSIT'] },
      },
    });

    if (activeTrips > 0) {
      throw new Error('Cannot delete driver with active trips');
    }

    const driver = await prisma.driver.update({
      where: { id },
      data: { isActive: false },
    });

    await prisma.activityLog.create({
      data: {
        userId,
        action: 'DELETE',
        entity: 'DRIVER',
        entityId: driver.id,
        details: `Deleted driver ${driver.name}`,
      },
    });

    return driver;
  }

  async searchDrivers(searchTerm) {
    const drivers = await prisma.driver.findMany({
      where: {
        isActive: true,
        OR: [
          { name: { contains: searchTerm, mode: 'insensitive' } },
          { licenseNumber: { contains: searchTerm, mode: 'insensitive' } },
        ],
      },
      take: 10,
      select: {
        id: true,
        name: true,
        licenseNumber: true,
        status: true,
        safetyScore: true,
      },
    });

    return drivers;
  }

  async getAvailableDrivers() {
    const drivers = await prisma.driver.findMany({
      where: {
        isActive: true,
        status: 'AVAILABLE',
        licenseExpiry: { gt: new Date() },
      },
      select: {
        id: true,
        name: true,
        licenseNumber: true,
        safetyScore: true,
      },
      orderBy: { name: 'asc' },
    });

    return drivers;
  }

  async getExpiringLicenses(days = 30) {
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + days);

    const drivers = await prisma.driver.findMany({
      where: {
        isActive: true,
        licenseExpiry: {
          gte: new Date(),
          lte: futureDate,
        },
      },
      select: {
        id: true,
        name: true,
        licenseNumber: true,
        licenseExpiry: true,
      },
      orderBy: { licenseExpiry: 'asc' },
    });

    return drivers;
  }
}

module.exports = new DriverService();
