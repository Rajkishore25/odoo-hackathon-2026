# TransitOps - Quick Start Guide

Complete guide to get TransitOps up and running in minutes.

## ✅ What You Need

- Node.js 18+ installed
- PostgreSQL database (or Supabase account)
- Git

## 🚀 Quick Setup (5 Minutes)

### Step 1: Clone & Install
```bash
cd odoo-hackathon-2026
npm install
```

### Step 2: Configure Database
Edit `backend/.env`:
```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public"
```

For local PostgreSQL:
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/transitops?schema=public"
```

For Supabase:
```env
DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT].supabase.co:5432/postgres"
```

### Step 3: Setup Database
```bash
# Generate Prisma Client
npm run db:generate

# Run migrations
npm run db:migrate

# Seed with sample data
npm run db:seed
```

### Step 4: Start Servers
```bash
# Terminal 1 - Backend API
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

## 🎯 Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000/api
- **Health Check**: http://localhost:5000/api/health

## 🔐 Default Login Credentials

**Admin Account:**
- Email: `admin@transitops.com`
- Password: `admin123`

**Fleet Manager:**
- Email: `manager@transitops.com`
- Password: `admin123`

**Dispatcher:**
- Email: `dispatcher@transitops.com`
- Password: `admin123`

## 📦 What's Included After Seeding

- ✅ 3 Users (Admin, Fleet Manager, Dispatcher)
- ✅ 5 Vehicles (TRK-001 to TRK-005)
- ✅ 4 Drivers with valid licenses
- ✅ Sample data ready for testing

## 🧪 Test the API

### 1. Login to get token
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@transitops.com","password":"admin123"}'
```

### 2. Get vehicles (use token from step 1)
```bash
curl -X GET http://localhost:5000/api/vehicles \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## 📁 Project Structure

```
odoo-hackathon-2026/
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── landing_page/  # All application pages
│   │   └── App.jsx        # Main app with routing
│   └── package.json
│
├── backend/               # Node.js backend
│   ├── src/
│   │   ├── controllers/   # Request handlers
│   │   ├── services/      # Business logic
│   │   ├── routes/        # API routes
│   │   ├── middleware/    # Auth, validation, etc.
│   │   └── config/        # Database, JWT config
│   ├── prisma/
│   │   ├── schema.prisma  # Database schema
│   │   └── seed.js        # Sample data
│   └── .env              # Environment variables
│
└── package.json          # Root package file
```

## 🛠 Available Commands

### Backend
```bash
npm run dev              # Start dev server
npm run start            # Start production server
npm run db:generate      # Generate Prisma Client
npm run db:migrate       # Run database migrations
npm run db:push          # Push schema without migration
npm run db:seed          # Seed sample data
npm run db:studio        # Open Prisma Studio (GUI)
```

### Frontend
```bash
cd frontend
npm run dev              # Start dev server
npm run build            # Build for production
npm run preview          # Preview production build
```

## 📊 Database Management

### View Data in Browser
```bash
npm run db:studio
```
Opens Prisma Studio at http://localhost:5555

### Reset Database
```bash
cd backend
npx prisma migrate reset
```

### Create New Migration
```bash
cd backend
npx prisma migrate dev --name your_migration_name
```

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout
- `GET /api/auth/profile` - Get user profile

### Vehicles
- `GET /api/vehicles` - List vehicles (paginated)
- `POST /api/vehicles` - Create vehicle
- `GET /api/vehicles/:id` - Get vehicle details
- `PUT /api/vehicles/:id` - Update vehicle
- `DELETE /api/vehicles/:id` - Delete vehicle

### Drivers
- `GET /api/drivers` - List drivers (paginated)
- `POST /api/drivers` - Create driver
- `GET /api/drivers/:id` - Get driver details
- `PUT /api/drivers/:id` - Update driver
- `DELETE /api/drivers/:id` - Delete driver

### Trips
- `GET /api/trips` - List trips (paginated)
- `POST /api/trips` - Create trip
- `POST /api/trips/:id/dispatch` - Dispatch trip
- `POST /api/trips/:id/complete` - Complete trip
- `POST /api/trips/:id/cancel` - Cancel trip

Full API docs: See `BACKEND_API_DOCS.md`

## 🎨 Frontend Features

### Pages Available
1. **Login** - Authentication
2. **Dashboard** - Stats, charts, recent activity
3. **Fleet Management** - Vehicle CRUD operations
4. **Driver Management** - Driver profiles
5. **Trip Management** - Trip dispatch and tracking
6. **Maintenance** - Service scheduling
7. **Fuel & Expenses** - Cost tracking
8. **Reports** - Analytics and export
9. **Settings** - User preferences

### UI Components
- Button, Card, Input, Select, Textarea
- Badge, Modal, Table, Pagination
- SearchBar, Loader, EmptyState
- Sidebar, Navbar, Breadcrumb

## 🔒 Security Features

- ✅ JWT Authentication
- ✅ Password hashing (bcrypt)
- ✅ Role-based access control
- ✅ Rate limiting
- ✅ CORS protection
- ✅ Helmet security headers
- ✅ Input validation (Zod)
- ✅ Activity logging

## 🐛 Troubleshooting

### Database Connection Issues
```bash
# Check your DATABASE_URL in backend/.env
# Make sure PostgreSQL is running
# For Supabase, check project is active
```

### Port Already in Use
```bash
# Backend (5000)
# Change PORT in backend/.env

# Frontend (5173)
# Vite will auto-increment port
```

### Prisma Issues
```bash
# Regenerate client
npm run db:generate

# Reset and reseed
cd backend
npx prisma migrate reset
npm run db:seed
```

### Frontend Build Issues
```bash
cd frontend
rm -rf node_modules
npm install
npm run dev
```

## 📝 Common Workflows

### Adding a New Vehicle
1. Login to frontend
2. Go to Fleet Management
3. Click "Add Vehicle"
4. Fill form and submit

### Creating and Dispatching a Trip
1. Go to Trip Management
2. Click "Create Trip"
3. Select vehicle and driver
4. Set origin, destination, cargo weight
5. Schedule date and create
6. Click trip → "Dispatch Trip"

### Checking Vehicle Maintenance
1. Go to Maintenance page
2. View upcoming services
3. Schedule new maintenance
4. Vehicle auto-moves to MAINTENANCE status

## 🚀 Production Deployment

### Backend
1. Set environment to production
2. Use production database
3. Run migrations
4. Start with `npm start`

### Frontend
1. Update API URL in frontend
2. Build: `npm run build`
3. Deploy `dist` folder to hosting

## 📚 Additional Resources

- **Frontend Details**: `frontend/PROJECT_OVERVIEW.md`
- **Backend Details**: `backend/README.md`
- **API Documentation**: `BACKEND_API_DOCS.md`
- **Database Schema**: `backend/prisma/schema.prisma`

## 💡 Tips

1. Use Prisma Studio to view database visually
2. Check browser console for frontend errors
3. Check terminal for backend errors
4. All API calls are logged in development mode
5. Activity logs track all important actions

## 🎯 Next Steps

1. ✅ Setup complete? Login to frontend
2. ✅ Test creating vehicles and drivers
3. ✅ Create and dispatch a test trip
4. ✅ Explore all modules
5. ✅ Check API documentation
6. ✅ Customize for your needs

---

## 🆘 Need Help?

- Check error messages in terminal
- Review API documentation
- Check Prisma Studio for data
- Verify environment variables
- Ensure database is accessible

---

**Built for Odoo Hackathon 2026**

Happy Coding! 🚀
