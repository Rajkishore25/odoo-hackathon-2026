<<<<<<< HEAD
import { Truck, Users, Route, TrendingUp, Clock, AlertTriangle, DollarSign, Wrench } from 'lucide-react';
import Card from '../../components/Card';
import Badge from '../../components/Badge';
import Button from '../../components/Button';
import './Dashboard.css';

const statsData = [
  { label: 'Total Vehicles', value: '48', change: '+4.2%', icon: Truck, color: '#F59E0B' },
  { label: 'Active Drivers', value: '32', change: '+2.1%', icon: Users, color: '#10B981' },
  { label: 'Active Trips', value: '12', change: '+8.3%', icon: Route, color: '#3B82F6' },
  { label: 'Total Revenue', value: '$54.2K', change: '+12.5%', icon: DollarSign, color: '#F59E0B' }
];

const recentTrips = [
  { id: 'TRP-001', vehicle: 'TRK-001', driver: 'John Doe', route: 'NYC → Boston', status: 'In Transit', time: '2h ago' },
  { id: 'TRP-002', vehicle: 'TRK-005', driver: 'Jane Smith', route: 'LA → SF', status: 'Completed', time: '4h ago' },
  { id: 'TRP-003', vehicle: 'TRK-012', driver: 'Mike Johnson', route: 'Chicago → Detroit', status: 'In Transit', time: '1h ago' },
  { id: 'TRP-004', vehicle: 'TRK-008', driver: 'Sarah Williams', route: 'Miami → Atlanta', status: 'Scheduled', time: '30m ago' }
];

const upcomingMaintenance = [
  { vehicle: 'TRK-001', type: 'Oil Change', dueDate: '2 days', priority: 'Medium' },
  { vehicle: 'TRK-015', type: 'Tire Replacement', dueDate: '5 days', priority: 'Low' },
  { vehicle: 'TRK-007', type: 'Brake Inspection', dueDate: 'Today', priority: 'High' },
  { vehicle: 'TRK-022', type: 'Engine Check', dueDate: '1 week', priority: 'Low' }
];

export default function Dashboard() {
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
            {recentTrips.map((trip) => (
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
            {upcomingMaintenance.map((item, index) => (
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
=======
import { useEffect, useState } from 'react';
import { Truck, Users, Route, TrendingUp, Clock, AlertTriangle, DollarSign, Wrench, RefreshCw } from 'lucide-react';
import Card from '../../components/Card';
import Badge from '../../components/Badge';
import Button from '../../components/Button';
import { apiGet } from '../../utils/api';
import './Dashboard.css';

const STATUS_VARIANTS = {
  IN_TRANSIT: 'info',
  COMPLETED: 'success',
  SCHEDULED: 'warning',
  CANCELLED: 'default',
};

const STATUS_LABELS = {
  IN_TRANSIT: 'In Transit',
  COMPLETED: 'Completed',
  SCHEDULED: 'Scheduled',
  CANCELLED: 'Cancelled',
};

const PRIORITY_VARIANTS = {
  HIGH: 'danger',
  MEDIUM: 'warning',
  LOW: 'default',
};

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [recentTrips, setRecentTrips] = useState([]);
  const [upcomingMaintenance, setUpcomingMaintenance] = useState([]);
  const [utilization, setUtilization] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAll = async () => {
    setLoading(true);
    setError(null);
    try {
      const [summaryRes, tripsRes, maintRes, utilRes] = await Promise.all([
        apiGet('/dashboard/summary'),
        apiGet('/dashboard/today-trips'),
        apiGet('/dashboard/upcoming-maintenance'),
        apiGet('/dashboard/fleet-utilization'),
      ]);

      if (summaryRes.success)     setSummary(summaryRes.data);
      if (tripsRes.success)       setRecentTrips(tripsRes.data ?? []);
      if (maintRes.success)       setUpcomingMaintenance(maintRes.data ?? []);
      if (utilRes.success)        setUtilization(utilRes.data);
    } catch (err) {
      console.error('Dashboard fetch error:', err);
      setError('Failed to load dashboard data. Please refresh.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  // Stat cards — safely read nested API shape
  const statsData = summary
    ? [
        {
          label: 'Total Vehicles',
          value: summary.vehicles?.total ?? 0,
          sub: `${summary.vehicles?.available ?? 0} available`,
          icon: Truck,
          color: '#F59E0B',
        },
        {
          label: 'Active Drivers',
          value: summary.drivers?.available ?? 0,
          sub: `${summary.drivers?.total ?? 0} total`,
          icon: Users,
          color: '#10B981',
        },
        {
          label: 'Active Trips',
          value: summary.trips?.active ?? 0,
          sub: `${summary.trips?.today ?? 0} today`,
          icon: Route,
          color: '#3B82F6',
        },
        {
          label: 'Trips Completed',
          value: summary.trips?.completed ?? 0,
          sub: `${summary.trips?.scheduled ?? 0} scheduled`,
          icon: DollarSign,
          color: '#8B5CF6',
        },
      ]
    : [];

  const utilPct = utilization
    ? Math.round((utilization.onTrip / Math.max(utilization.total, 1)) * 100)
    : 0;
  const maintPct = utilization
    ? Math.round((utilization.maintenance / Math.max(utilization.total, 1)) * 100)
    : 0;
  const availPct = 100 - utilPct - maintPct;

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">Dashboard</h1>
          <p className="dashboard-subtitle">Welcome back! Here's what's happening today.</p>
        </div>
        <Button
          variant="primary"
          icon={<RefreshCw size={18} />}
          onClick={fetchAll}
          disabled={loading}
        >
          Refresh
        </Button>
      </div>

      {error && (
        <div className="error-banner">
          <AlertTriangle size={18} />
          <p>{error}</p>
        </div>
      )}

      {loading && !summary ? (
        <div className="loading-container">
          <p>Loading dashboard data...</p>
        </div>
      ) : (
        <>
          {/* Stat Cards */}
          <div className="dashboard-stats">
            {statsData.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index} className="stat-card">
                  <div className="stat-header">
                    <div
                      className="stat-icon"
                      style={{ background: `${stat.color}20`, color: stat.color }}
                    >
                      <Icon size={24} />
                    </div>
                    <span className="stat-sub">{stat.sub}</span>
                  </div>
                  <div className="stat-content">
                    <h3 className="stat-value">{stat.value}</h3>
                    <p className="stat-label">{stat.label}</p>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Recent Trips + Maintenance */}
          <div className="dashboard-grid">
            <Card title="Today's Trips" className="dashboard-card">
              {recentTrips.length === 0 ? (
                <p className="dashboard-empty">No trips scheduled for today.</p>
              ) : (
                <div className="trips-list">
                  {recentTrips.map((trip) => (
                    <div key={trip.id} className="trip-item">
                      <div className="trip-info">
                        <div className="trip-header">
                          <span className="trip-id">{trip.id.slice(0, 8).toUpperCase()}</span>
                          <Badge
                            variant={STATUS_VARIANTS[trip.status] ?? 'default'}
                            size="sm"
                          >
                            {STATUS_LABELS[trip.status] ?? trip.status}
                          </Badge>
                        </div>
                        <div className="trip-details">
                          <span className="trip-route">
                            {trip.origin} → {trip.destination}
                          </span>
                          <span className="trip-meta">
                            {trip.vehicle?.registrationNumber} · {trip.driver?.name}
                          </span>
                        </div>
                      </div>
                      <span className="trip-time">
                        {new Date(trip.scheduledDate).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </Card>

            <Card title="Upcoming Maintenance" className="dashboard-card">
              {upcomingMaintenance.length === 0 ? (
                <p className="dashboard-empty">No maintenance scheduled in the next 7 days.</p>
              ) : (
                <div className="maintenance-list">
                  {upcomingMaintenance.map((item) => (
                    <div key={item.id} className="maintenance-item">
                      <div className="maintenance-icon">
                        <Wrench size={18} />
                      </div>
                      <div className="maintenance-info">
                        <div className="maintenance-header">
                          <span className="maintenance-vehicle">
                            {item.vehicle?.registrationNumber ?? '—'}
                          </span>
                          <Badge
                            variant={PRIORITY_VARIANTS[item.priority] ?? 'default'}
                            size="sm"
                          >
                            {item.priority}
                          </Badge>
                        </div>
                        <p className="maintenance-type">{item.type}</p>
                        <div className="maintenance-due">
                          <Clock size={14} />
                          <span>
                            {new Date(item.scheduledDate).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>

          {/* Fleet Utilization */}
          {utilization && (
            <Card title="Fleet Utilization" className="dashboard-card">
              <div className="utilization-chart">
                <div className="utilization-bar">
                  <div
                    className="utilization-fill"
                    style={{ width: `${utilPct}%` }}
                  >
                    {utilPct > 0 && (
                      <span className="utilization-label">
                        On Trip: {utilization.onTrip}
                      </span>
                    )}
                  </div>
                </div>
                <div className="utilization-stats">
                  <div className="utilization-stat">
                    <span className="utilization-stat-label">On Trip</span>
                    <span className="utilization-stat-value">{utilPct}%</span>
                  </div>
                  <div className="utilization-stat">
                    <span className="utilization-stat-label">Available</span>
                    <span className="utilization-stat-value">{availPct}%</span>
                  </div>
                  <div className="utilization-stat">
                    <span className="utilization-stat-label">Maintenance</span>
                    <span className="utilization-stat-value">{maintPct}%</span>
                  </div>
                </div>
              </div>
            </Card>
          )}

          {/* Alerts */}
          {summary && summary.maintenance?.upcoming > 0 && (
            <div className="dashboard-alerts">
              <Card className="alert-card">
                <div className="alert-content">
                  <div className="alert-icon">
                    <AlertTriangle size={24} />
                  </div>
                  <div className="alert-text">
                    <h4>Maintenance Attention Required</h4>
                    <p>
                      {summary.maintenance.upcoming} vehicle
                      {summary.maintenance.upcoming !== 1 ? 's have' : ' has'} upcoming
                      or in-progress maintenance
                    </p>
                  </div>
                  <Button variant="warning" size="sm">
                    View Details
                  </Button>
                </div>
              </Card>
            </div>
          )}
        </>
      )}
    </div>
  );
}
>>>>>>> rk
