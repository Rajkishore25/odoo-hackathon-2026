import { useEffect, useState } from 'react';
import { Truck, Users, Route, TrendingUp, Clock, AlertTriangle, DollarSign, Wrench } from 'lucide-react';
import Card from '../../components/Card';
import Badge from '../../components/Badge';
import Button from '../../components/Button';
import { apiGet } from '../../utils/api';
import './Dashboard.css';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const data = await apiGet('/dashboard/summary');
      if (data.success) {
        setStats(data.data);
      }
    } catch (err) {
      console.error('Failed to fetch dashboard data:', err);
      setError('Failed to load dashboard data');
      // Use mock data as fallback
      setStats(mockStats);
    } finally {
      setLoading(false);
    }
  };

  // Mock data for fallback
  const mockStats = {
    totalVehicles: 48,
    activeDrivers: 32,
    activeTrips: 12,
    totalRevenue: 54200,
    recentTrips: [
      { id: 'TRP-001', vehicle: 'TRK-001', driver: 'John Doe', route: 'NYC → Boston', status: 'In Transit', time: '2h ago' },
      { id: 'TRP-002', vehicle: 'TRK-005', driver: 'Jane Smith', route: 'LA → SF', status: 'Completed', time: '4h ago' },
      { id: 'TRP-003', vehicle: 'TRK-012', driver: 'Mike Johnson', route: 'Chicago → Detroit', status: 'In Transit', time: '1h ago' },
      { id: 'TRP-004', vehicle: 'TRK-008', driver: 'Sarah Williams', route: 'Miami → Atlanta', status: 'Scheduled', time: '30m ago' }
    ],
    upcomingMaintenance: [
      { vehicle: 'TRK-001', type: 'Oil Change', dueDate: '2 days', priority: 'Medium' },
      { vehicle: 'TRK-015', type: 'Tire Replacement', dueDate: '5 days', priority: 'Low' },
      { vehicle: 'TRK-007', type: 'Brake Inspection', dueDate: 'Today', priority: 'High' },
      { vehicle: 'TRK-022', type: 'Engine Check', dueDate: '1 week', priority: 'Low' }
    ]
  };

  const currentStats = stats || mockStats;

  const statsData = [
    { label: 'Total Vehicles', value: currentStats.totalVehicles, change: '+4.2%', icon: Truck, color: '#F59E0B' },
    { label: 'Active Drivers', value: currentStats.activeDrivers, change: '+2.1%', icon: Users, color: '#10B981' },
    { label: 'Active Trips', value: currentStats.activeTrips, change: '+8.3%', icon: Route, color: '#3B82F6' },
    { label: 'Total Revenue', value: `$${(currentStats.totalRevenue / 1000).toFixed(1)}K`, change: '+12.5%', icon: DollarSign, color: '#F59E0B' }
  ];
  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">Dashboard</h1>
          <p className="dashboard-subtitle">Welcome back! Here's what's happening today.</p>
        </div>
        <Button variant="primary" icon={<TrendingUp size={18} />}>
          View Analytics
        </Button>
      </div>

      {loading && (
        <div className="loading-container">
          <p>Loading dashboard data...</p>
        </div>
      )}

      {error && (
        <div className="error-banner">
          <AlertTriangle size={18} />
          <p>{error}</p>
        </div>
      )}

      <div className="dashboard-stats">
        {statsData.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="stat-card">
              <div className="stat-header">
                <div className="stat-icon" style={{ background: `${stat.color}20`, color: stat.color }}>
                  <Icon size={24} />
                </div>
                <Badge variant="success" size="sm">{stat.change}</Badge>
              </div>
              <div className="stat-content">
                <h3 className="stat-value">{stat.value}</h3>
                <p className="stat-label">{stat.label}</p>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="dashboard-grid">
        <Card title="Recent Trips" className="dashboard-card">
          <div className="trips-list">
            {currentStats.recentTrips.map((trip) => (
              <div key={trip.id} className="trip-item">
                <div className="trip-info">
                  <div className="trip-header">
                    <span className="trip-id">{trip.id}</span>
                    <Badge 
                      variant={
                        trip.status === 'Completed' ? 'success' : 
                        trip.status === 'In Transit' ? 'info' : 
                        'warning'
                      }
                      size="sm"
                    >
                      {trip.status}
                    </Badge>
                  </div>
                  <div className="trip-details">
                    <span className="trip-route">{trip.route}</span>
                    <span className="trip-meta">{trip.vehicle} · {trip.driver}</span>
                  </div>
                </div>
                <span className="trip-time">{trip.time}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Upcoming Maintenance" className="dashboard-card">
          <div className="maintenance-list">
            {currentStats.upcomingMaintenance.map((item, index) => (
              <div key={index} className="maintenance-item">
                <div className="maintenance-icon">
                  <Wrench size={18} />
                </div>
                <div className="maintenance-info">
                  <div className="maintenance-header">
                    <span className="maintenance-vehicle">{item.vehicle}</span>
                    <Badge 
                      variant={
                        item.priority === 'High' ? 'danger' : 
                        item.priority === 'Medium' ? 'warning' : 
                        'default'
                      }
                      size="sm"
                    >
                      {item.priority}
                    </Badge>
                  </div>
                  <p className="maintenance-type">{item.type}</p>
                  <div className="maintenance-due">
                    <Clock size={14} />
                    <span>Due in {item.dueDate}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card title="Fleet Utilization" className="dashboard-card">
        <div className="utilization-chart">
          <div className="utilization-bar">
            <div className="utilization-fill" style={{ width: '75%' }}>
              <span className="utilization-label">Active: 36 vehicles</span>
            </div>
          </div>
          <div className="utilization-stats">
            <div className="utilization-stat">
              <span className="utilization-stat-label">Active</span>
              <span className="utilization-stat-value">75%</span>
            </div>
            <div className="utilization-stat">
              <span className="utilization-stat-label">Idle</span>
              <span className="utilization-stat-value">15%</span>
            </div>
            <div className="utilization-stat">
              <span className="utilization-stat-label">Maintenance</span>
              <span className="utilization-stat-value">10%</span>
            </div>
          </div>
        </div>
      </Card>

      <div className="dashboard-alerts">
        <Card className="alert-card">
          <div className="alert-content">
            <div className="alert-icon">
              <AlertTriangle size={24} />
            </div>
            <div className="alert-text">
              <h4>Attention Required</h4>
              <p>3 vehicles need immediate maintenance attention</p>
            </div>
            <Button variant="warning" size="sm">View Details</Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
