import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
<<<<<<< HEAD
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Login from './landing_page/auth/Login';
=======
import { AuthProvider, useAuth } from './context/AuthContext';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Login from './landing_page/auth/Login';
import Register from './landing_page/auth/Register';
>>>>>>> rk
import Dashboard from './landing_page/dashboard/Dashboard';
import Fleet from './landing_page/fleet/Fleet';
import Drivers from './landing_page/drivers/Drivers';
import Trips from './landing_page/trips/Trips';
import Maintenance from './landing_page/maintenance/Maintenance';
import Expenses from './landing_page/expenses/Expenses';
import Reports from './landing_page/reports/Reports';
import Settings from './landing_page/settings/Settings';
import NotFound from './landing_page/NotFound';
import './App.css';
<<<<<<< HEAD
=======

function ProtectedRoute({ children, title }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="app-layout">
        <Sidebar />
        <div className="app-main">
          <Navbar title="Loading..." />
          <div className="app-content">
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
              <p>Loading...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
>>>>>>> rk

function AppLayout({ children, title }) {
  return (
    <div className="app-layout">
      <Sidebar />
      <div className="app-main">
        <Navbar title={title} />
        <div className="app-content">
          {children}
        </div>
      </div>
    </div>
  );
}

<<<<<<< HEAD
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />

=======
function AppLayout({ children, title }) {
  return (
    <ProtectedRoute title={title}>
      {children}
    </ProtectedRoute>
  );
}

function AppContent() {
  const { isAuthenticated, loading } = useAuth();

  // Don't render any routes until auth state is resolved.
  // This prevents a flash-redirect to /login while verifyToken is in flight.
  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', background: '#111827', color: '#9CA3AF' }}>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Navigate to={isAuthenticated ? '/dashboard' : '/login'} replace />} />
        
>>>>>>> rk
        <Route path="/dashboard" element={<AppLayout title="Dashboard"><Dashboard /></AppLayout>} />
        <Route path="/fleet" element={<AppLayout title="Fleet Management"><Fleet /></AppLayout>} />
        <Route path="/drivers" element={<AppLayout title="Driver Management"><Drivers /></AppLayout>} />
        <Route path="/trips" element={<AppLayout title="Trip Management"><Trips /></AppLayout>} />
        <Route path="/maintenance" element={<AppLayout title="Maintenance"><Maintenance /></AppLayout>} />
        <Route path="/expenses" element={<AppLayout title="Fuel & Expenses"><Expenses /></AppLayout>} />
        <Route path="/reports" element={<AppLayout title="Reports & Analytics"><Reports /></AppLayout>} />
        <Route path="/settings" element={<AppLayout title="Settings"><Settings /></AppLayout>} />
<<<<<<< HEAD

=======
        
>>>>>>> rk
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

<<<<<<< HEAD
export default App;
=======
function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;

>>>>>>> rk
