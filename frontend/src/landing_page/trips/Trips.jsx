import { useState, useEffect, useCallback } from 'react';
import { Plus, MapPin, Calendar, Loader, AlertCircle, RefreshCw } from 'lucide-react';
import Card from '../../components/Card';
import Button from '../../components/Button';
import SearchBar from '../../components/SearchBar';
import Table from '../../components/Table';
import Badge from '../../components/Badge';
import Modal from '../../components/Modal';
import Input from '../../components/Input';
import Select from '../../components/Select';
import Textarea from '../../components/Textarea';
import { apiGet, apiPost } from '../../utils/api';
import './Trips.css';

const STATUS_VARIANTS = {
  COMPLETED: 'success',
  IN_TRANSIT: 'info',
  SCHEDULED: 'warning',
  CANCELLED: 'default',
};

const STATUS_LABELS = {
  COMPLETED: 'Completed',
  IN_TRANSIT: 'In Transit',
  SCHEDULED: 'Scheduled',
  CANCELLED: 'Cancelled',
};

const EMPTY_FORM = {
  origin: '',
  destination: '',
  vehicleId: '',
  driverId: '',
  cargoWeight: '',
  scheduledDate: '',
  notes: '',
};

export default function Trips() {
  const [trips, setTrips] = useState([]);
  const [totalTrips, setTotalTrips] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [loadingTrips, setLoadingTrips] = useState(true);
  const [tripsError, setTripsError] = useState('');

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [availableVehicles, setAvailableVehicles] = useState([]);
  const [availableDrivers, setAvailableDrivers] = useState([]);
  const [loadingOptions, setLoadingOptions] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [newTrip, setNewTrip] = useState(EMPTY_FORM);

  // Fetch trips list
  const fetchTrips = useCallback(async () => {
    setLoadingTrips(true);
    setTripsError('');
    try {
      const params = searchTerm ? `?search=${encodeURIComponent(searchTerm)}` : '';
      const data = await apiGet(`/trips${params}`);
      if (data.success) {
        setTrips(data.data.trips ?? data.data);
        setTotalTrips(data.pagination?.total ?? (data.data.trips ?? data.data).length);
      } else {
        setTripsError(data.message || 'Failed to load trips');
      }
    } catch (err) {
      setTripsError(err.message || 'Failed to load trips');
    } finally {
      setLoadingTrips(false);
    }
  }, [searchTerm]);

  useEffect(() => {
    const timeout = setTimeout(fetchTrips, searchTerm ? 400 : 0);
    return () => clearTimeout(timeout);
  }, [fetchTrips]);

  // Fetch available vehicles + drivers when modal opens
  const openAddModal = async () => {
    setIsAddModalOpen(true);
    setSubmitError('');
    setNewTrip(EMPTY_FORM);
    setLoadingOptions(true);
    try {
      const [vehiclesRes, driversRes] = await Promise.all([
        apiGet('/vehicles/available'),
        apiGet('/drivers/available'),
      ]);
      setAvailableVehicles(vehiclesRes.success ? vehiclesRes.data : []);
      setAvailableDrivers(driversRes.success ? driversRes.data : []);
    } catch {
      setSubmitError('Could not load available vehicles and drivers. Please try again.');
    } finally {
      setLoadingOptions(false);
    }
  };

  const closeAddModal = () => {
    setIsAddModalOpen(false);
    setSubmitError('');
    setNewTrip(EMPTY_FORM);
  };

  const handleAddTrip = async (e) => {
    e.preventDefault();
    setSubmitError('');
    setSubmitting(true);

    try {
      // Convert scheduledDate from local datetime-local value to ISO string
      const payload = {
        ...newTrip,
        cargoWeight: parseFloat(newTrip.cargoWeight),
        scheduledDate: new Date(newTrip.scheduledDate).toISOString(),
      };

      const data = await apiPost('/trips', payload);

      if (data.success) {
        closeAddModal();
        fetchTrips();
      } else {
        setSubmitError(data.message || 'Failed to create trip');
      }
    } catch (err) {
      setSubmitError(err.message || 'Failed to create trip');
    } finally {
      setSubmitting(false);
    }
  };

  const vehicleOptions = availableVehicles.map((v) => ({
    label: `${v.registrationNumber} — ${v.model} (cap: ${v.capacity}t)`,
    value: v.id,
  }));

  const driverOptions = availableDrivers.map((d) => ({
    label: `${d.name} (${d.licenseNumber}) · Safety: ${d.safetyScore}`,
    value: d.id,
  }));

  const columns = [
    {
      label: 'Trip ID',
      key: 'id',
      render: (row) => (
        <span className="trip-id" title={row.id}>
          {row.id.slice(0, 8).toUpperCase()}
        </span>
      ),
    },
    {
      label: 'Route',
      key: 'route',
      render: (row) => (
        <div className="trip-route">
          <div className="route-location">{row.origin}</div>
          <div className="route-arrow">→</div>
          <div className="route-location">{row.destination}</div>
        </div>
      ),
    },
    {
      label: 'Vehicle',
      key: 'vehicle',
      render: (row) =>
        row.vehicle ? `${row.vehicle.registrationNumber} (${row.vehicle.model})` : '—',
    },
    {
      label: 'Driver',
      key: 'driver',
      render: (row) => (row.driver ? row.driver.name : '—'),
    },
    {
      label: 'Status',
      key: 'status',
      render: (row) => (
        <Badge variant={STATUS_VARIANTS[row.status] ?? 'default'}>
          {STATUS_LABELS[row.status] ?? row.status}
        </Badge>
      ),
    },
    {
      label: 'Cargo (t)',
      key: 'cargoWeight',
      render: (row) => row.cargoWeight ?? '—',
    },
    {
      label: 'Scheduled',
      key: 'scheduledDate',
      render: (row) =>
        row.scheduledDate
          ? new Date(row.scheduledDate).toLocaleDateString()
          : '—',
    },
  ];

  return (
    <div className="trips">
      <div className="trips-header">
        <div>
          <h1 className="trips-title">Trip Management</h1>
          <p className="trips-subtitle">
            Track and manage all trips
            {!loadingTrips && ` · ${totalTrips} total`}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <Button
            variant="secondary"
            icon={<RefreshCw size={18} />}
            onClick={fetchTrips}
            disabled={loadingTrips}
          >
            Refresh
          </Button>
          <Button variant="primary" icon={<Plus size={18} />} onClick={openAddModal}>
            Create Trip
          </Button>
        </div>
      </div>

      <Card className="trips-card">
        <div className="trips-filters">
          <SearchBar
            placeholder="Search by origin, destination or ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {loadingTrips ? (
          <div className="trips-loading">
            <Loader size={24} className="spin" />
            <span>Loading trips...</span>
          </div>
        ) : tripsError ? (
          <div className="trips-error">
            <AlertCircle size={20} />
            <span>{tripsError}</span>
          </div>
        ) : trips.length === 0 ? (
          <div className="trips-empty">
            <p>No trips found{searchTerm ? ' matching your search' : ''}.</p>
          </div>
        ) : (
          <Table
            columns={columns}
            data={trips}
            onRowClick={(row) => console.log('Trip selected:', row.id)}
          />
        )}
      </Card>

      {/* Create Trip Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={closeAddModal}
        title="Create New Trip"
        size="md"
      >
        {loadingOptions ? (
          <div className="trips-loading" style={{ padding: '2rem 0' }}>
            <Loader size={24} className="spin" />
            <span>Loading available vehicles and drivers...</span>
          </div>
        ) : (
          <form onSubmit={handleAddTrip} className="trips-form">
            {submitError && (
              <div className="trips-form-error">
                <AlertCircle size={16} />
                <span>{submitError}</span>
              </div>
            )}

            <Input
              label="Origin"
              placeholder="Starting location"
              value={newTrip.origin}
              onChange={(e) => setNewTrip({ ...newTrip, origin: e.target.value })}
              icon={<MapPin size={18} />}
              required
              disabled={submitting}
            />
            <Input
              label="Destination"
              placeholder="Ending location"
              value={newTrip.destination}
              onChange={(e) => setNewTrip({ ...newTrip, destination: e.target.value })}
              icon={<MapPin size={18} />}
              required
              disabled={submitting}
            />

            <Select
              label={`Assign Vehicle${availableVehicles.length === 0 ? ' (none available)' : ` (${availableVehicles.length} available)`}`}
              options={vehicleOptions}
              value={newTrip.vehicleId}
              onChange={(e) => setNewTrip({ ...newTrip, vehicleId: e.target.value })}
              required
              disabled={submitting || availableVehicles.length === 0}
              placeholder="Select an available vehicle"
            />

            <Select
              label={`Assign Driver${availableDrivers.length === 0 ? ' (none available)' : ` (${availableDrivers.length} available)`}`}
              options={driverOptions}
              value={newTrip.driverId}
              onChange={(e) => setNewTrip({ ...newTrip, driverId: e.target.value })}
              required
              disabled={submitting || availableDrivers.length === 0}
              placeholder="Select an available driver"
            />

            <Input
              label="Cargo Weight (tonnes)"
              type="number"
              step="0.1"
              min="0.1"
              placeholder="e.g. 5.5"
              value={newTrip.cargoWeight}
              onChange={(e) => setNewTrip({ ...newTrip, cargoWeight: e.target.value })}
              required
              disabled={submitting}
            />

            <Input
              label="Scheduled Date & Time"
              type="datetime-local"
              value={newTrip.scheduledDate}
              onChange={(e) => setNewTrip({ ...newTrip, scheduledDate: e.target.value })}
              icon={<Calendar size={18} />}
              required
              disabled={submitting}
            />

            <Textarea
              label="Notes"
              placeholder="Additional trip information..."
              value={newTrip.notes}
              onChange={(e) => setNewTrip({ ...newTrip, notes: e.target.value })}
              rows={3}
              disabled={submitting}
            />

            <div className="trips-form-actions">
              <Button
                type="button"
                variant="secondary"
                onClick={closeAddModal}
                disabled={submitting}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                disabled={
                  submitting ||
                  availableVehicles.length === 0 ||
                  availableDrivers.length === 0
                }
              >
                {submitting ? (
                  <>
                    <Loader size={16} className="spin" /> Creating...
                  </>
                ) : (
                  'Create Trip'
                )}
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
