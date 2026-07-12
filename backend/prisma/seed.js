const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  const hashedPassword = await bcrypt.hash('admin123', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@transitops.com' },
    update: {},
    create: {
      email: 'admin@transitops.com',
      password: hashedPassword,
      name: 'Admin User',
      phone: '+1234567890',
      role: 'ADMIN',
    },
  });

  console.log('✅ Admin user created:', admin.email);

  const fleetManager = await prisma.user.upsert({
    where: { email: 'manager@transitops.com' },
    update: {},
    create: {
      email: 'manager@transitops.com',
      password: hashedPassword,
      name: 'Fleet Manager',
      phone: '+1234567891',
      role: 'FLEET_MANAGER',
    },
  });

  console.log('✅ Fleet Manager created:', fleetManager.email);

  const dispatcher = await prisma.user.upsert({
    where: { email: 'dispatcher@transitops.com' },
    update: {},
    create: {
      email: 'dispatcher@transitops.com',
      password: hashedPassword,
      name: 'Dispatcher User',
      phone: '+1234567892',
      role: 'DISPATCHER',
    },
  });

  console.log('✅ Dispatcher created:', dispatcher.email);

  const vehicles = await prisma.vehicle.createMany({
    data: [
      {
        registrationNumber: 'TRK-001',
        model: 'Ford F-150',
        year: 2022,
        capacity: 1500.0,
        mileage: 45230,
        status: 'AVAILABLE',
      },
      {
        registrationNumber: 'TRK-002',
        model: 'Chevrolet Silverado',
        year: 2021,
        capacity: 1800.0,
        mileage: 38120,
        status: 'AVAILABLE',
      },
      {
        registrationNumber: 'TRK-003',
        model: 'Ram 1500',
        year: 2023,
        capacity: 1600.0,
        mileage: 12450,
        status: 'MAINTENANCE',
      },
      {
        registrationNumber: 'TRK-004',
        model: 'Toyota Tundra',
        year: 2022,
        capacity: 1500.0,
        mileage: 52890,
        status: 'AVAILABLE',
      },
      {
        registrationNumber: 'TRK-005',
        model: 'GMC Sierra',
        year: 2021,
        capacity: 1700.0,
        mileage: 67340,
        status: 'AVAILABLE',
      },
    ],
    skipDuplicates: true,
  });

  console.log(`✅ ${vehicles.count} vehicles created`);

  const futureDate = new Date();
  futureDate.setFullYear(futureDate.getFullYear() + 2);

  const drivers = await prisma.driver.createMany({
    data: [
      {
        name: 'John Doe',
        email: 'john.doe@transitops.com',
        phone: '+1234567900',
        licenseNumber: 'DL-12345',
        licenseExpiry: futureDate,
        safetyScore: 4.8,
        status: 'AVAILABLE',
      },
      {
        name: 'Jane Smith',
        email: 'jane.smith@transitops.com',
        phone: '+1234567901',
        licenseNumber: 'DL-12346',
        licenseExpiry: futureDate,
        safetyScore: 4.9,
        status: 'AVAILABLE',
      },
      {
        name: 'Mike Johnson',
        email: 'mike.johnson@transitops.com',
        phone: '+1234567902',
        licenseNumber: 'DL-12347',
        licenseExpiry: futureDate,
        safetyScore: 4.7,
        status: 'AVAILABLE',
      },
      {
        name: 'Sarah Williams',
        email: 'sarah.williams@transitops.com',
        phone: '+1234567903',
        licenseNumber: 'DL-12348',
        licenseExpiry: futureDate,
        safetyScore: 5.0,
        status: 'AVAILABLE',
      },
    ],
    skipDuplicates: true,
  });

  console.log(`✅ ${drivers.count} drivers created`);

  console.log('🎉 Seed completed successfully!');
  console.log('\n📧 Login credentials:');
  console.log('   Email: admin@transitops.com');
  console.log('   Password: admin123');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
