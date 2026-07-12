# TransitOps - Smart Transport Operations Platform

A complete, production-quality fleet management and transport operations platform built with React 19, Vite, and modern web technologies.

## 🚀 Features

### Core Modules
- **Dashboard** - Real-time overview with statistics, recent trips, maintenance alerts, and fleet utilization
- **Fleet Management** - Complete vehicle tracking, status monitoring, and management
- **Driver Management** - Driver profiles, performance metrics, and assignment tracking
- **Trip Management** - Route planning, trip scheduling, and status tracking
- **Maintenance** - Preventive maintenance scheduling and service history
- **Fuel & Expenses** - Cost tracking, expense categorization, and analytics
- **Reports & Analytics** - Comprehensive reporting with export capabilities
- **Settings** - Profile, notifications, security, and preferences management

### UI Components
- Professional dark theme with premium styling
- Fully responsive design (mobile, tablet, desktop)
- Reusable component library:
  - Button, Card, Input, Select, Textarea
  - Badge, Modal, Table, Loader
  - Pagination, SearchBar, EmptyState
  - Sidebar, Navbar, Breadcrumb

## 🛠 Tech Stack

- **React 19** - Latest React with modern hooks
- **Vite** - Lightning-fast build tool
- **React Router DOM** - Client-side routing
- **Lucide React** - Beautiful icon library
- **CSS Modules** - Scoped styling
- **Inter Font** - Modern typography

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Button.jsx/css
│   │   ├── Card.jsx/css
│   │   ├── Input.jsx/css
│   │   ├── Select.jsx/css
│   │   ├── Textarea.jsx/css
│   │   ├── Badge.jsx/css
│   │   ├── Modal.jsx/css
│   │   ├── Table.jsx/css
│   │   ├── Loader.jsx/css
│   │   ├── Pagination.jsx/css
│   │   ├── SearchBar.jsx/css
│   │   ├── EmptyState.jsx/css
│   │   ├── Sidebar.jsx/css
│   │   ├── Navbar.jsx/css
│   │   └── Breadcrumb.jsx/css
│   │
│   ├── landing_page/        # Main application pages
│   │   ├── auth/
│   │   │   └── Login.jsx/css
│   │   ├── dashboard/
│   │   │   └── Dashboard.jsx/css
│   │   ├── fleet/
│   │   │   └── Fleet.jsx/css
│   │   ├── drivers/
│   │   │   └── Drivers.jsx/css
│   │   ├── trips/
│   │   │   └── Trips.jsx/css
│   │   ├── maintenance/
│   │   │   └── Maintenance.jsx/css
│   │   ├── expenses/
│   │   │   └── Expenses.jsx/css
│   │   ├── reports/
│   │   │   └── Reports.jsx/css
│   │   ├── settings/
│   │   │   └── Settings.jsx/css
│   │   └── NotFound.jsx/css
│   │
│   ├── App.jsx              # Main app with routing
│   ├── App.css              # App-level styles
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
│
├── public/                  # Static assets
├── index.html               # HTML template
├── package.json             # Dependencies
└── vite.config.js           # Vite configuration
```

## 🎨 Design System

### Colors
- **Background Primary**: #111827
- **Background Secondary**: #1F2937
- **Background Card**: #273449
- **Border**: #374151
- **Primary**: #F59E0B (Amber)
- **Success**: #10B981 (Green)
- **Info**: #3B82F6 (Blue)
- **Warning**: #F97316 (Orange)
- **Danger**: #EF4444 (Red)
- **Text Primary**: #F9FAFB
- **Text Secondary**: #9CA3AF

### Typography
- **Font**: Inter (Google Fonts)
- **Sizes**: 13px - 96px (responsive scaling)

### Spacing
- **Base**: 8px grid system
- **Border Radius**: 8px, 10px, 12px

## 🚦 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Development Server
The app runs on `http://localhost:5173`

### Login Credentials (Demo)
- Email: `admin@transitops.com`
- Password: `admin123`

## 🔑 Key Features

### Dashboard
- Real-time statistics cards
- Fleet utilization visualization
- Recent trips list
- Upcoming maintenance alerts
- High-priority notifications

### Fleet Management
- Vehicle inventory table
- Advanced search and filtering
- Status badges (Active, Idle, Maintenance)
- Add/Edit/Delete operations
- Export functionality

### Driver Management
- Card-based driver profiles
- Performance ratings
- Contact information
- License tracking
- Trip statistics

### Trip Management
- Route visualization
- Vehicle and driver assignment
- Status tracking (Scheduled, In Transit, Completed)
- Date scheduling
- Distance tracking

### Maintenance
- Service scheduling
- Priority levels (Low, Medium, High)
- Cost tracking
- Due date monitoring
- Service history

### Expenses
- Expense categorization
- Cost analytics
- Monthly summaries
- Vehicle-wise breakdown
- Export reports

### Reports
- Multiple report types
- PDF/CSV export
- Date range filtering
- Visual analytics
- Revenue trends

### Settings
- Profile management
- Notification preferences
- Security settings
- Application preferences
- Theme customization

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- **Desktop**: 1024px+
- **Tablet**: 768px - 1023px
- **Mobile**: < 768px

## 🎯 Best Practices

- ✅ Component-based architecture
- ✅ Separation of concerns
- ✅ Reusable UI components
- ✅ Consistent naming conventions
- ✅ CSS scoping per component
- ✅ Accessibility considerations
- ✅ Loading states and error handling
- ✅ Form validation
- ✅ Responsive design patterns

## 🔧 Customization

### Adding New Pages
1. Create component in `src/landing_page/[module]/`
2. Add corresponding CSS file
3. Add route in `App.jsx`
4. Update Sidebar navigation

### Styling
- Global styles: `src/index.css`
- CSS variables defined in `:root`
- Component-specific styles in respective `.css` files

## 📄 License

This project is built for the Odoo Hackathon 2026.

## 👥 Credits

Built with React, Vite, and modern web technologies.
Design inspired by Linear, Stripe, and Notion dashboards.
