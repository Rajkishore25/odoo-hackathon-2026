# TransitOps Backend API

Production-ready RESTful API for the TransitOps Smart Transport Operations Platform.

## 🛠 Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL (Supabase)
- **ORM**: Prisma
- **Authentication**: JWT + bcrypt
- **Validation**: Zod
- **File Upload**: Multer
- **Security**: Helmet, CORS, Rate Limiting
- **Logging**: Morgan

## 📁 Project Structure

```
backend/
├── prisma/
│   ├── schema.prisma       # Database schema
│   └── seed.js            # Seed data
├── src/
│   ├── config/            # Configuration files
│   │   ├── database.js
│   │   └── jwt.js
│   ├── controllers/       # Request handlers
│   │   ├── auth.controller.js
│   │   ├── vehicle.controller.js
│   │   ├── driver.controller.js
│   │   └── trip.controller.js
│   ├── middleware/        # Custom middleware
│   │   ├── auth.js
│   │   ├── errorHandler.js
│   │   ├── validate.js
│   │   └── upload.js
│   ├── routes/            # API routes
│   │   ├── auth.routes.js
│   │   ├── vehicle.routes.js
│   │   ├── driver.routes.js
│   │   └── trip.routes.js
│   ├── services/          # Business logic
│   │   ├── auth.service.js
│   │   ├── vehicle.service.js
│   │   ├── driver.service.js
│   │   └── trip.service.js
│   ├── utils/             # Utility functions
│   │   ├── password.js
│   │   ├── response.js
│   │   └── pagination.js
│   ├── validators/        # Zod schemas
│   │   ├── auth.validator.js
│   │   ├── vehicle.validator.js
│   │   ├── driver.validator.js
│   │   └── trip.validator.js
│   ├── uploads/          # File uploads
│   ├── app.js            # Express app
│   └── server.js         # Server entry point
├── .env                  # Environment variables
├── .env.example         # Environment template
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL (or Supabase account)
- npm or yarn

### Installation

1. **Install dependencies**
```bash
npm install
```

2. **Setup environment variables**
```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env` with your database credentials.

3. **Setup database**
```bash
# Generate Prisma Client
npm run db:generate

# Run migrations
npm run db:migrate

# Seed database
npm run db:seed
```

4. **Start server**
```bash
# Development
npm run dev

# Production
npm start
```

Server runs on: `http://localhost:5000`

## 📊 Database Schema

### User Roles
- `ADMIN` - Full system access
- `FLEET_MANAGER` - Vehicle and driver management
- `DISPATCHER` - Trip management and dispatch
- `SAFETY_OFFICER` - Safety monitoring
- `FINANCIAL_ANALYST` - Financial reports

### Main Tables
- **Users** - Authentication and roles
- **Vehicles** - Fleet inventory
- **Drivers** - Driver profiles
- **Trips** - Trip management
- **Maintenance** - Vehicle maintenance
- **FuelLogs** - Fuel consumption
- **Expenses** - Financial tracking
- **Notifications** - User notifications
- **ActivityLogs** - Audit trail

## 🔐 Authentication

### Register
```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe",
  "phone": "+1234567890",
  "role": "FLEET_MANAGER"
}
```

### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "admin@transitops.com",
  "password": "admin123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "uuid",
      "email": "admin@transitops.com",
      "name": "Admin User",
      "role": "ADMIN"
    },
    "accessToken": "jwt-token",
    "refreshToken": "refresh-token"
  }
}
```

### Protected Routes
Add header to requests:
```
Authorization: Bearer <access-token>
```

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout (protected)
- `POST /api/auth/refresh-token` - Refresh access token
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password
- `GET /api/auth/profile` - Get user profile (protected)

### Vehicles
- `POST /api/vehicles` - Create vehicle (ADMIN, FLEET_MANAGER)
- `GET /api/vehicles` - Get all vehicles (paginated)
- `GET /api/vehicles/:id` - Get vehicle by ID
- `PUT /api/vehicles/:id` - Update vehicle (ADMIN, FLEET_MANAGER)
- `DELETE /api/vehicles/:id` - Delete vehicle (ADMIN, FLEET_MANAGER)
- `GET /api/vehicles/search?q=TRK` - Search vehicles
- `GET /api/vehicles/available` - Get available vehicles

### Drivers
- `POST /api/drivers` - Create driver (ADMIN, FLEET_MANAGER)
- `GET /api/drivers` - Get all drivers (paginated)
- `GET /api/drivers/:id` - Get driver by ID
- `PUT /api/drivers/:id` - Update driver (ADMIN, FLEET_MANAGER)
- `DELETE /api/drivers/:id` - Delete driver (ADMIN, FLEET_MANAGER)
- `GET /api/drivers/search?q=John` - Search drivers
- `GET /api/drivers/available` - Get available drivers
- `GET /api/drivers/expiring-licenses?days=30` - Get expiring licenses

### Trips
- `POST /api/trips` - Create trip (ADMIN, FLEET_MANAGER, DISPATCHER)
- `POST /api/trips/:id/dispatch` - Dispatch trip (ADMIN, DISPATCHER)
- `POST /api/trips/:id/complete` - Complete trip (ADMIN, DISPATCHER)
- `POST /api/trips/:id/cancel` - Cancel trip (ADMIN, DISPATCHER)
- `GET /api/trips` - Get all trips (paginated)
- `GET /api/trips/:id` - Get trip by ID
- `PUT /api/trips/:id` - Update trip (ADMIN, FLEET_MANAGER, DISPATCHER)
- `GET /api/trips/history?vehicleId=&driverId=` - Get trip history

## 🔍 Query Parameters

All GET endpoints support:
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `search` - Search term
- `sortBy` - Field to sort by
- `order` - Sort order (asc/desc)
- `status` - Filter by status

**Example:**
```
GET /api/vehicles?page=1&limit=20&search=TRK&status=AVAILABLE&sortBy=createdAt&order=desc
```

## ✅ Business Rules

### Vehicle Management
- Registration number must be unique
- Cannot delete vehicle with active trips
- Vehicle status changes automatically on trip dispatch/completion

### Driver Management
- License number must be unique
- License must not be expired
- Cannot delete driver with active trips
- Driver status changes automatically on trip dispatch/completion

### Trip Management
- Vehicle must be AVAILABLE
- Driver must be AVAILABLE with valid license
- Cargo weight cannot exceed vehicle capacity
- Vehicle/Driver cannot have multiple active trips
- Dispatch changes both vehicle and driver status to ON_TRIP
- Complete restores both to AVAILABLE
- Cancel restores both to AVAILABLE

## 📦 Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { }
}
```

### Paginated Response
```json
{
  "success": true,
  "message": "Data retrieved",
  "data": [],
  "pagination": {
    "total": 50,
    "page": 1,
    "limit": 10,
    "totalPages": 5,
    "hasNextPage": true,
    "hasPrevPage": false
  }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message",
  "errors": []
}
```

## 🔒 Security Features

- JWT authentication
- Password hashing with bcrypt
- Rate limiting
- Helmet security headers
- CORS configuration
- Input validation with Zod
- Role-based access control
- Activity logging

## 🧪 Default Credentials

After seeding:

**Admin:**
- Email: `admin@transitops.com`
- Password: `admin123`

**Fleet Manager:**
- Email: `manager@transitops.com`
- Password: `admin123`

**Dispatcher:**
- Email: `dispatcher@transitops.com`
- Password: `admin123`

## 🛠 Development

```bash
# Run development server
npm run dev

# Generate Prisma Client
npm run db:generate

# Create migration
npm run db:migrate

# Push schema without migration
npm run db:push

# Seed database
npm run db:seed

# Open Prisma Studio
npm run db:studio
```

## 📊 Database Commands

```bash
# View data in browser
npm run db:studio

# Reset database
cd backend && npx prisma migrate reset

# Create new migration
cd backend && npx prisma migrate dev --name migration_name
```

## 🐛 Error Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request (Validation error)
- `401` - Unauthorized (Invalid token)
- `403` - Forbidden (Insufficient permissions)
- `404` - Not Found
- `409` - Conflict (Duplicate entry)
- `500` - Internal Server Error

## 📝 Activity Logging

All CREATE, UPDATE, DELETE operations are logged in the ActivityLog table with:
- User ID
- Action type
- Entity type
- Entity ID
- Details
- Timestamp

## 🚀 Production Deployment

1. Set `NODE_ENV=production`
2. Use production database URL
3. Run `npm run db:migrate:prod`
4. Start with `npm start`

## 📄 License

Built for Odoo Hackathon 2026
