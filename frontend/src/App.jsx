import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Login from './landing_page/auth/Login';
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

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        
        <Route path="/dashboard" element={<AppLayout title="Dashboard"><Dashboard /></AppLayout>} />
        <Route path="/fleet" element={<AppLayout title="Fleet Management"><Fleet /></AppLayout>} />
        <Route path="/drivers" element={<AppLayout title="Driver Management"><Drivers /></AppLayout>} />
        <Route path="/trips" element={<AppLayout title="Trip Management"><Trips /></AppLayout>} />
        <Route path="/maintenance" element={<AppLayout title="Maintenance"><Maintenance /></AppLayout>} />
        <Route path="/expenses" element={<AppLayout title="Fuel & Expenses"><Expenses /></AppLayout>} />
        <Route path="/reports" element={<AppLayout title="Reports & Analytics"><Reports /></AppLayout>} />
        <Route path="/settings" element={<AppLayout title="Settings"><Settings /></AppLayout>} />
        
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
