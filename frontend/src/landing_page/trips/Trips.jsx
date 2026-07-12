import { useState } from 'react';
import { Plus, MapPin, Calendar } from 'lucide-react';
import Card from '../../components/Card';
import Button from '../../components/Button';
import SearchBar from '../../components/SearchBar';
import Table from '../../components/Table';
import Badge from '../../components/Badge';
import Modal from '../../components/Modal';
import Input from '../../components/Input';
import Select from '../../components/Select';
import Textarea from '../../components/Textarea';
import './Trips.css';

const tripsData = [
  { id: 'TRP-001', origin: 'New York, NY', destination: 'Boston, MA', vehicle: 'TRK-001', driver: 'John Doe', status: 'In Transit', date: '2024-01-25', distance: '215 mi' },
  { id: 'TRP-002', origin: 'Los Angeles, CA', destination: 'San Francisco, CA', vehicle: 'TRK-005', driver: 'Jane Smith', status: 'Completed', date: '2024-01-24', distance: '383 mi' },
  { id: 'TRP-003', origin: 'Chicago, IL', destination: 'Detroit, MI', vehicle: 'TRK-012', driver: 'Mike Johnson', status: 'In Transit', date: '2024-01-25', distance: '283 mi' },
  { id: 'TRP-004', origin: 'Miami, FL', destination: 'Atlanta, GA', vehicle: 'TRK-008', driver: 'Sarah Williams', status: 'Scheduled', date: '2024-01-26', distance: '662 mi' },
  { id: 'TRP-005', origin: 'Houston, TX', destination: 'Dallas, TX', vehicle: 'TRK-015', driver: 'Tom Brown', status: 'Completed', date: '2024-01-23', distance: '239 mi' },
  { id: 'TRP-006', origin: 'Seattle, WA', destination: 'Portland, OR', vehicle: 'TRK-022', driver: 'Emily Davis', status: 'Scheduled', date: '2024-01-27', distance: '173 mi' }
];

const vehicleOptions = [
  { label: 'TRK-001', value: 'TRK-001' },
  { label: 'TRK-005', value: 'TRK-005' },
  { label: 'TRK-012', value: 'TRK-012' }
];

const driverOptions = [
  { label: 'John Doe', value: 'John Doe' },
  { label: 'Jane Smith', value: 'Jane Smith' },
  { label: 'Mike Johnson', value: 'Mike Johnson' }
];

export default function Trips() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newTrip, setNewTrip] = useState({
    origin: '',
    destination: '',
    vehicle: '',
    driver: '',
    date: '',
    notes: ''
  });

  const columns = [
    { label: 'Trip ID', key: 'id', render: (row) => <span className="trip-id">{row.id}</span> },
    { 
      label: 'Route', 
      key: 'route',
      render: (row) => (
        <div className="trip-route">
          <div className="route-location">{row.origin}</div>
          <div className="route-arrow">→</div>
          <div className="route-location">{row.destination}</div>
        </div>
      )
    },
    { label: 'Vehicle', key: 'vehicle' },
    { label: 'Driver', key: 'driver' },
    { 
      label: 'Status', 
      key: 'status',
      render: (row) => (
        <Badge 
          variant={
            row.status === 'Completed' ? 'success' : 
            row.status === 'In Transit' ? 'info' : 
            'warning'
          }
        >
          {row.status}
        </Badge>
      )
    },
    { label: 'Distance', key: 'distance' },
    { label: 'Date', key: 'date' }
  ];

  const filteredTrips = tripsData.filter(trip =>
    trip.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    trip.origin.toLowerCase().includes(searchTerm.toLowerCase()) ||
    trip.destination.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddTrip = (e) => {
    e.preventDefault();
    console.log('Adding trip:', newTrip);
    setIsAddModalOpen(false);
    setNewTrip({ origin: '', destination: '', vehicle: '', driver: '', date: '', notes: '' });
  };

  return (
    <div className="trips">
      <div className="trips-header">
        <div>
          <h1 className="trips-title">Trip Management</h1>
          <p className="trips-subtitle">Track and manage all trips</p>
        </div>
        <Button variant="primary" icon={<Plus size={18} />} onClick={() => setIsAddModalOpen(true)}>
          Create Trip
        </Button>
      </div>

      <Card className="trips-card">
        <div className="trips-filters">
          <SearchBar
            placeholder="Search trips..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <Table
          columns={columns}
          data={filteredTrips}
          onRowClick={(row) => console.log('Clicked:', row)}
        />
      </Card>

      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Create New Trip"
        size="md"
      >
        <form onSubmit={handleAddTrip} className="trips-form">
          <Input
            label="Origin"
            placeholder="Starting location"
            value={newTrip.origin}
            onChange={(e) => setNewTrip({ ...newTrip, origin: e.target.value })}
            icon={<MapPin size={18} />}
            required
          />
          <Input
            label="Destination"
            placeholder="Ending location"
            value={newTrip.destination}
            onChange={(e) => setNewTrip({ ...newTrip, destination: e.target.value })}
            icon={<MapPin size={18} />}
            required
          />
          <Select
            label="Assign Vehicle"
            options={vehicleOptions}
            value={newTrip.vehicle}
            onChange={(e) => setNewTrip({ ...newTrip, vehicle: e.target.value })}
            required
          />
          <Select
            label="Assign Driver"
            options={driverOptions}
            value={newTrip.driver}
            onChange={(e) => setNewTrip({ ...newTrip, driver: e.target.value })}
            required
          />
          <Input
            label="Scheduled Date"
            type="date"
            value={newTrip.date}
            onChange={(e) => setNewTrip({ ...newTrip, date: e.target.value })}
            icon={<Calendar size={18} />}
            required
          />
          <Textarea
            label="Notes"
            placeholder="Additional trip information..."
            value={newTrip.notes}
            onChange={(e) => setNewTrip({ ...newTrip, notes: e.target.value })}
            rows={3}
          />
          <div className="trips-form-actions">
            <Button type="button" variant="secondary" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Create Trip
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
