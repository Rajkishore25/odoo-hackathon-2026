const { prisma } = require('../config/database');
const { getPagination, getPaginationMeta } = require('../utils/pagination');

class TripService {
  async createTrip(data, userId) {
    const vehicle = await prisma.vehicle.findUnique({
      where: { id: data.vehicleId },
    });

    if (!vehicle || vehicle.status !== 'AVAILABLE') {
      throw new Error('Vehicle is not available');
    }

    if (data.cargoWeight > vehicle.capacity) {
      throw new Error(`Cargo weight exceeds vehicle capacity of ${vehicle.capacity}`);
    }

    const driver = await prisma.driver.findUnique({
      where: { id: data.driverId },
    });

    if (!driver || driver.status !== 'AVAILABLE') {
      throw new Error('Driver is not available');
    }

    if (new Date(driver.licenseExpiry) <= new Date()) {
      throw new Error('Driver license has expired');
    }

    const activeVehicleTrips = await prisma.trip.count({
      where: {
        vehicleId: data.vehicleId,
        status: { in: ['SCHEDULED', 'IN_TRANSIT'] },
      },
    });

    if (activeVehicleTrips > 0) {
      throw new Error('Vehicle already has an active trip');
    }

    const activeDriverTrips = await prisma.trip.count({
      where: {
        driverId: data.driverId,
        status: { in: ['SCHEDULED', 'IN_TRANSIT'] },
      },
    });

    if (activeDriverTrips > 0) {
      throw new Error('Driver already has an active trip');
    }

    const trip = await prisma.trip.create({
      data: {
        ...data,
        scheduledDate: new Date(data.scheduledDate),
      },
      include: {
        vehicle: true,
        driver: true,
      },
    });

    await prisma.activityLog.create({
      data: {
        userId,
        action: 'CREATE',
        entity: 'TRIP',
        entityId: trip.id,
        details: `Created trip ${trip.id} from ${trip.origin} to ${trip.destination}`,
      },
    });

    return trip;
  }

  async dispatchTrip(tripId, userId) {
    const trip = await prisma.trip.findUnique({
      where: { id: tripId },
      include: { vehicle: true, driver: true },
    });

    if (!trip || trip.status !== 'SCHEDULED') {
      throw new Error('Trip cannot be dispatched');
    }

    const [updatedTrip] = await prisma.$transaction([
      prisma.trip.update({
        where: { id: tripId },
        data: {
          status: 'IN_TRANSIT',
          dispatchedAt: new Date(),
        },
        include: {
          vehicle: true,
          driver: true,
        },
      }),
      prisma.vehicle.update({
        where: { id: trip.vehicleId },
        data: { status: 'ON_TRIP' },
      }),
      prisma.driver.update({
        where: { id: trip.driverId },
        data: { status: 'ON_TRIP' },
      }),
    ]);

    await prisma.activityLog.create({
      data: {
        userId,
        action: 'DISPATCH',
        entity: 'TRIP',
        entityId: trip.id,
        details: `Dispatched trip ${trip.id}`,
      },
    });

    return updatedTrip;
  }

  async completeTrip(tripId, userId) {
    const trip = await prisma.trip.findUnique({
      where: { id: tripId },
      include: { vehicle: true, driver: true },
    });

    if (!trip || trip.status !== 'IN_TRANSIT') {
      throw new Error('Trip cannot be completed');
    }

    const [updatedTrip] = await prisma.$transaction([
      prisma.trip.update({
        where: { id: tripId },
        data: {
          status: 'COMPLETED',
          completedAt: new Date(),
        },
        include: {
          vehicle: true,
          driver: true,
        },
      }),
      prisma.vehicle.update({
        where: { id: trip.vehicleId },
        data: { status: 'AVAILABLE' },
      }),
      prisma.driver.update({
        where: { id: trip.driverId },
        data: {
          status: 'AVAILABLE',
          totalTrips: { increment: 1 },
        },
      }),
    ]);

    await prisma.activityLog.create({
      data: {
        userId,
        action: 'COMPLETE',
        entity: 'TRIP',
        entityId: trip.id,
        details: `Completed trip ${trip.id}`,
      },
    });

    return updatedTrip;
  }

  async cancelTrip(tripId, userId) {
    const trip = await prisma.trip.findUnique({
      where: { id: tripId },
      include: { vehicle: true, driver: true },
    });

    if (!trip || trip.status === 'COMPLETED' || trip.status === 'CANCELLED') {
      throw new Error('Trip cannot be cancelled');
    }

    const updates = [
      prisma.trip.update({
        where: { id: tripId },
        data: {
          status: 'CANCELLED',
          cancelledAt: new Date(),
        },
        include: {
          vehicle: true,
          driver: true,
        },
      }),
    ];

    if (trip.status === 'IN_TRANSIT') {
      updates.push(
        prisma.vehicle.update({
          where: { id: trip.vehicleId },
          data: { status: 'AVAILABLE' },
        }),
        prisma.driver.update({
          where: { id: trip.driverId },
          data: { status: 'AVAILABLE' },
        })
      );
    }

    const [updatedTrip] = await prisma.$transaction(updates);

    await prisma.activityLog.create({
      data: {
        userId,
        action: 'CANCEL',
        entity: 'TRIP',
        entityId: trip.id,
        details: `Cancelled trip ${trip.id}`,
      },
    });

    return updatedTrip;
  }

  async getAllTrips(query) {
    const { page, limit, skip } = getPagination(query);
    const { search, status, vehicleId, driverId, sortBy = 'scheduledDate', order = 'desc' } = query;

    const where = {
      ...(search && {
        OR: [
          { origin: { contains: search, mode: 'insensitive' } },
          { destination: { contains: search, mode: 'insensitive' } },
          { id: { contains: search, mode: 'insensitive' } },
        ],
      }),
      ...(status && { status }),
      ...(vehicleId && { vehicleId }),
      ...(driverId && { driverId }),
    };

    const [trips, total] = await Promise.all([
      prisma.trip.findMany({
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
            },
          },
          driver: {
            select: {
              id: true,
              name: true,
              licenseNumber: true,
            },
          },
        },
      }),
      prisma.trip.count({ where }),
    ]);

    const pagination = getPaginationMeta(total, page, limit);

    return { trips, pagination };
  }

  async getTripById(id) {
    const trip = await prisma.trip.findUnique({
      where: { id },
      include: {
        vehicle: true,
        driver: true,
        fuelLogs: {
          orderBy: { filledAt: 'desc' },
        },
        expenses: {
          orderBy: { date: 'desc' },
        },
      },
    });

    if (!trip) {
      throw new Error('Trip not found');
    }

    return trip;
  }

  async updateTrip(id, data, userId) {
    const trip = await prisma.trip.findUnique({ where: { id } });

    if (!trip || trip.status !== 'SCHEDULED') {
      throw new Error('Only scheduled trips can be updated');
    }

    // If reassigning to a different vehicle, verify it is available
    if (data.vehicleId && data.vehicleId !== trip.vehicleId) {
      const vehicle = await prisma.vehicle.findUnique({ where: { id: data.vehicleId } });
      if (!vehicle || vehicle.status !== 'AVAILABLE') {
        throw new Error('Selected vehicle is not available');
      }
      const activeVehicleTrips = await prisma.trip.count({
        where: {
          vehicleId: data.vehicleId,
          status: { in: ['SCHEDULED', 'IN_TRANSIT'] },
        },
      });
      if (activeVehicleTrips > 0) {
        throw new Error('Selected vehicle already has an active trip');
      }
    }

    // If reassigning to a different driver, verify they are available
    if (data.driverId && data.driverId !== trip.driverId) {
      const driver = await prisma.driver.findUnique({ where: { id: data.driverId } });
      if (!driver || driver.status !== 'AVAILABLE') {
        throw new Error('Selected driver is not available');
      }
      if (new Date(driver.licenseExpiry) <= new Date()) {
        throw new Error('Selected driver license has expired');
      }
      const activeDriverTrips = await prisma.trip.count({
        where: {
          driverId: data.driverId,
          status: { in: ['SCHEDULED', 'IN_TRANSIT'] },
        },
      });
      if (activeDriverTrips > 0) {
        throw new Error('Selected driver already has an active trip');
      }
    }

    if (data.scheduledDate) {
      data.scheduledDate = new Date(data.scheduledDate);
    }

    const updatedTrip = await prisma.trip.update({
      where: { id },
      data: {
        ...data,
        updatedAt: new Date(),
      },
      include: {
        vehicle: true,
        driver: true,
      },
    });

    await prisma.activityLog.create({
      data: {
        userId,
        action: 'UPDATE',
        entity: 'TRIP',
        entityId: trip.id,
        details: `Updated trip ${trip.id}`,
      },
    });

    return updatedTrip;
  }

  async getTripHistory(vehicleId, driverId) {
    const where = {};
    if (vehicleId) where.vehicleId = vehicleId;
    if (driverId) where.driverId = driverId;

    const trips = await prisma.trip.findMany({
      where: {
        ...where,
        status: 'COMPLETED',
      },
      orderBy: { completedAt: 'desc' },
      take: 20,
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
            licenseNumber: true,
          },
        },
      },
    });

    return trips;
  }
}

module.exports = new TripService();
