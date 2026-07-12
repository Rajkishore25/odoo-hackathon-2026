# TransitOps API Documentation

Complete API reference for the TransitOps backend.

## Base URL
```
http://localhost:5000/api
```

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

---

## 🔐 Authentication Endpoints

### 1. Register User
```http
POST /api/auth/register
```

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe",
  "phone": "+1234567890",
  "role": "FLEET_MANAGER"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "FLEET_MANAGER",
    "createdAt": "2024-01-25T10:00:00.000Z"
  }
}
```

---

### 2. Login
```http
POST /api/auth/login
```

**Request Body:**
```json
{
  "email": "admin@transitops.com",
  "password": "admin123"
}
```

**Response (200):**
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
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

### 3. Refresh Token
```http
POST /api/auth/refresh-token
```

**Request Body:**
```json
{
  "refreshToken": "your-refresh-token"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Token refreshed successfully",
  "data": {
    "accessToken": "new-jwt-token"
  }
}
```

---

### 4. Logout (Protected)
```http
POST /api/auth/logout
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Logout successful",
  "data": null
}
```

---

### 5. Get Profile (Protected)
```http
GET /api/auth/profile
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Profile retrieved successfully",
  "data": {
    "id": "uuid",
    "email": "admin@transitops.com",
    "name": "Admin User",
    "role": "ADMIN",
    "isActive": true
  }
}
```

---

## 🚗 Vehicle Endpoints

### 1. Create Vehicle (Protected)
```http
POST /api/vehicles
Authorization: Bearer <token>
Roles: ADMIN, FLEET_MANAGER
```

**Request Body:**
```json
{
  "registrationNumber": "TRK-006",
  "model": "Ford F-150",
  "year": 2023,
  "capacity": 1500,
  "mileage": 0,
  "lastServiceDate": "2024-01-01T00:00:00.000Z",
  "insuranceExpiry": "2025-12-31T00:00:00.000Z"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Vehicle created successfully",
  "data": {
    "id": "uuid",
    "registrationNumber": "TRK-006",
    "model": "Ford F-150",
    "year": 2023,
    "capacity": 1500,
    "status": "AVAILABLE",
    "mileage": 0,
    "isActive": true,
    "createdAt": "2024-01-25T10:00:00.000Z"
  }
}
```

---

### 2. Get All Vehicles (Protected)
```http
GET /api/vehicles?page=1&limit=10&search=TRK&status=AVAILABLE&sortBy=createdAt&order=desc
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Vehicles retrieved successfully",
  "data": [
    {
      "id": "uuid",
      "registrationNumber": "TRK-001",
      "model": "Ford F-150",
      "year": 2022,
      "capacity": 1500,
      "status": "AVAILABLE",
      "mileage": 45230,
      "_count": {
        "trips": 25,
        "maintenanceRecords": 5
      }
    }
  ],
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

---

### 3. Get Vehicle by ID (Protected)
```http
GET /api/vehicles/:id
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Vehicle retrieved successfully",
  "data": {
    "id": "uuid",
    "registrationNumber": "TRK-001",
    "model": "Ford F-150",
    "year": 2022,
    "capacity": 1500,
    "status": "AVAILABLE",
    "trips": [],
    "maintenanceRecords": [],
    "_count": {
      "trips": 25,
      "maintenanceRecords": 5
    }
  }
}
```

---

### 4. Update Vehicle (Protected)
```http
PUT /api/vehicles/:id
Authorization: Bearer <token>
Roles: ADMIN, FLEET_MANAGER
```

**Request Body:**
```json
{
  "status": "MAINTENANCE",
  "mileage": 46000
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Vehicle updated successfully",
  "data": {
    "id": "uuid",
    "registrationNumber": "TRK-001",
    "status": "MAINTENANCE",
    "mileage": 46000
  }
}
```

---

### 5. Delete Vehicle (Protected)
```http
DELETE /api/vehicles/:id
Authorization: Bearer <token>
Roles: ADMIN, FLEET_MANAGER
```

**Response (200):**
```json
{
  "success": true,
  "message": "Vehicle deleted successfully",
  "data": null
}
```

---

### 6. Search Vehicles (Protected)
```http
GET /api/vehicles/search?q=TRK
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Search results retrieved",
  "data": [
    {
      "id": "uuid",
      "registrationNumber": "TRK-001",
      "model": "Ford F-150",
      "status": "AVAILABLE"
    }
  ]
}
```

---

### 7. Get Available Vehicles (Protected)
```http
GET /api/vehicles/available
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Available vehicles retrieved",
  "data": [
    {
      "id": "uuid",
      "registrationNumber": "TRK-001",
      "model": "Ford F-150",
      "capacity": 1500
    }
  ]
}
```

---

## 👤 Driver Endpoints

### 1. Create Driver (Protected)
```http
POST /api/drivers
Authorization: Bearer <token>
Roles: ADMIN, FLEET_MANAGER
```

**Request Body:**
```json
{
  "name": "Tom Brown",
  "email": "tom@transitops.com",
  "phone": "+1234567905",
  "licenseNumber": "DL-12350",
  "licenseExpiry": "2026-12-31T00:00:00.000Z",
  "address": "123 Main St, City",
  "safetyScore": 4.5
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Driver created successfully",
  "data": {
    "id": "uuid",
    "name": "Tom Brown",
    "email": "tom@transitops.com",
    "licenseNumber": "DL-12350",
    "status": "AVAILABLE",
    "safetyScore": 4.5,
    "totalTrips": 0
  }
}
```

---

### 2. Get All Drivers (Protected)
```http
GET /api/drivers?page=1&limit=10&search=John&status=AVAILABLE
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Drivers retrieved successfully",
  "data": [
    {
      "id": "uuid",
      "name": "John Doe",
      "email": "john@transitops.com",
      "licenseNumber": "DL-12345",
      "status": "AVAILABLE",
      "safetyScore": 4.8,
      "totalTrips": 25,
      "_count": {
        "trips": 25
      }
    }
  ],
  "pagination": {
    "total": 20,
    "page": 1,
    "limit": 10,
    "totalPages": 2,
    "hasNextPage": true,
    "hasPrevPage": false
  }
}
```

---

### 3. Get Expiring Licenses (Protected)
```http
GET /api/drivers/expiring-licenses?days=30
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Expiring licenses retrieved",
  "data": [
    {
      "id": "uuid",
      "name": "John Doe",
      "licenseNumber": "DL-12345",
      "licenseExpiry": "2024-02-15T00:00:00.000Z"
    }
  ]
}
```

---

## 🚚 Trip Endpoints

### 1. Create Trip (Protected)
```http
POST /api/trips
Authorization: Bearer <token>
Roles: ADMIN, FLEET_MANAGER, DISPATCHER
```

**Request Body:**
```json
{
  "vehicleId": "vehicle-uuid",
  "driverId": "driver-uuid",
  "origin": "New York, NY",
  "destination": "Boston, MA",
  "cargoWeight": 1200,
  "distance": 215,
  "scheduledDate": "2024-01-26T08:00:00.000Z",
  "notes": "Handle with care"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Trip created successfully",
  "data": {
    "id": "uuid",
    "vehicleId": "vehicle-uuid",
    "driverId": "driver-uuid",
    "origin": "New York, NY",
    "destination": "Boston, MA",
    "cargoWeight": 1200,
    "distance": 215,
    "status": "SCHEDULED",
    "scheduledDate": "2024-01-26T08:00:00.000Z",
    "vehicle": {
      "registrationNumber": "TRK-001",
      "model": "Ford F-150"
    },
    "driver": {
      "name": "John Doe",
      "licenseNumber": "DL-12345"
    }
  }
}
```

---

### 2. Dispatch Trip (Protected)
```http
POST /api/trips/:id/dispatch
Authorization: Bearer <token>
Roles: ADMIN, DISPATCHER
```

**Response (200):**
```json
{
  "success": true,
  "message": "Trip dispatched successfully",
  "data": {
    "id": "uuid",
    "status": "IN_TRANSIT",
    "dispatchedAt": "2024-01-26T08:15:00.000Z",
    "vehicle": {
      "status": "ON_TRIP"
    },
    "driver": {
      "status": "ON_TRIP"
    }
  }
}
```

---

### 3. Complete Trip (Protected)
```http
POST /api/trips/:id/complete
Authorization: Bearer <token>
Roles: ADMIN, DISPATCHER
```

**Response (200):**
```json
{
  "success": true,
  "message": "Trip completed successfully",
  "data": {
    "id": "uuid",
    "status": "COMPLETED",
    "completedAt": "2024-01-26T14:30:00.000Z",
    "vehicle": {
      "status": "AVAILABLE"
    },
    "driver": {
      "status": "AVAILABLE",
      "totalTrips": 26
    }
  }
}
```

---

### 4. Cancel Trip (Protected)
```http
POST /api/trips/:id/cancel
Authorization: Bearer <token>
Roles: ADMIN, DISPATCHER
```

**Response (200):**
```json
{
  "success": true,
  "message": "Trip cancelled successfully",
  "data": {
    "id": "uuid",
    "status": "CANCELLED",
    "cancelledAt": "2024-01-26T09:00:00.000Z"
  }
}
```

---

### 5. Get All Trips (Protected)
```http
GET /api/trips?page=1&limit=10&status=IN_TRANSIT&vehicleId=uuid&driverId=uuid
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Trips retrieved successfully",
  "data": [
    {
      "id": "uuid",
      "origin": "New York, NY",
      "destination": "Boston, MA",
      "status": "IN_TRANSIT",
      "scheduledDate": "2024-01-26T08:00:00.000Z",
      "vehicle": {
        "registrationNumber": "TRK-001"
      },
      "driver": {
        "name": "John Doe"
      }
    }
  ],
  "pagination": {
    "total": 100,
    "page": 1,
    "limit": 10,
    "totalPages": 10,
    "hasNextPage": true,
    "hasPrevPage": false
  }
}
```

---

## 🔧 Status Enums

### User Roles
- `ADMIN`
- `FLEET_MANAGER`
- `DISPATCHER`
- `SAFETY_OFFICER`
- `FINANCIAL_ANALYST`

### Vehicle Status
- `AVAILABLE`
- `ON_TRIP`
- `MAINTENANCE`
- `RETIRED`

### Driver Status
- `AVAILABLE`
- `ON_TRIP`
- `OFF_DUTY`
- `SUSPENDED`

### Trip Status
- `SCHEDULED`
- `IN_TRANSIT`
- `COMPLETED`
- `CANCELLED`

---

## ⚠️ Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email address"
    }
  ]
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Invalid or expired token",
  "errors": null
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "Access denied",
  "errors": null
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Resource not found",
  "errors": null
}
```

### 409 Conflict
```json
{
  "success": false,
  "message": "Duplicate entry. Record already exists.",
  "errors": null
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Internal server error",
  "errors": null
}
```

---

## 📊 Business Rules

1. **Vehicle must be AVAILABLE** to be assigned to a trip
2. **Driver must be AVAILABLE** and have a valid license
3. **Cargo weight cannot exceed vehicle capacity**
4. **One active trip per vehicle** at a time
5. **One active trip per driver** at a time
6. **Dispatching a trip** changes vehicle and driver status to ON_TRIP
7. **Completing a trip** restores vehicle and driver to AVAILABLE
8. **Cancelling a trip** restores resources to AVAILABLE
9. **Cannot delete resources** with active trips

---

## 🧪 Testing with cURL

### Login Example
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@transitops.com","password":"admin123"}'
```

### Get Vehicles with Token
```bash
curl -X GET "http://localhost:5000/api/vehicles?page=1&limit=10" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Create Trip
```bash
curl -X POST http://localhost:5000/api/trips \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "vehicleId": "uuid",
    "driverId": "uuid",
    "origin": "New York",
    "destination": "Boston",
    "cargoWeight": 1200,
    "scheduledDate": "2024-01-26T08:00:00.000Z"
  }'
```

---

## 📝 Notes

- All timestamps are in ISO 8601 format
- All IDs are UUIDs
- Pagination is available on all list endpoints
- Search is case-insensitive
- Rate limiting: 100 requests per 15 minutes per IP
- All protected routes require valid JWT token

---

Built for Odoo Hackathon 2026
