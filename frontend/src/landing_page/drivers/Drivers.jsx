import { useState } from 'react';
import { Plus, User, Phone, Mail, Award } from 'lucide-react';
import Card from '../../components/Card';
import Button from '../../components/Button';
import SearchBar from '../../components/SearchBar';
import Badge from '../../components/Badge';
import Modal from '../../components/Modal';
import Input from '../../components/Input';
import Select from '../../components/Select';
import './Drivers.css';

const driversData = [
  { id: 1, name: 'John Doe', phone: '+1 234-567-8901', email: 'john@transitops.com', license: 'DL-12345', status: 'Active', rating: 4.8, trips: 245 },
  { id: 2, name: 'Jane Smith', phone: '+1 234-567-8902', email: 'jane@transitops.com', license: 'DL-12346', status: 'Active', rating: 4.9, trips: 312 },
  { id: 3, name: 'Mike Johnson', phone: '+1 234-567-8903', email: 'mike@transitops.com', license: 'DL-12347', status: 'On Leave', rating: 4.7, trips: 189 },
  { id: 4, name: 'Sarah Williams', phone: '+1 234-567-8904', email: 'sarah@transitops.com', license: 'DL-12348', status: 'Active', rating: 5.0, trips: 278 },
  { id: 5, name: 'Tom Brown', phone: '+1 234-567-8905', email: 'tom@transitops.com', license: 'DL-12349', status: 'Active', rating: 4.6, trips: 156 },
  { id: 6, name: 'Emily Davis', phone: '+1 234-567-8906', email: 'emily@transitops.com', license: 'DL-12350', status: 'Inactive', rating: 4.8, trips: 201 }
];

export default function Drivers() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedDriver, setSelectedDriver] = useState(null);
  const [newDriver, setNewDriver] = useState({
    name: '',
    phone: '',
    email: '',
    license: ''
  });

  const filteredDrivers = driversData.filter(driver =>
    driver.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    driver.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    driver.license.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddDriver = (e) => {
    e.preventDefault();
    console.log('Adding driver:', newDriver);
    setIsAddModalOpen(false);
    setNewDriver({ name: '', phone: '', email: '', license: '' });
  };

  return (
    <div className="drivers">
      <div className="drivers-header">
        <div>
          <h1 className="drivers-title">Driver Management</h1>
          <p className="drivers-subtitle">Manage your driver team and performance</p>
        </div>
        <Button variant="primary" icon={<Plus size={18} />} onClick={() => setIsAddModalOpen(true)}>
          Add Driver
        </Button>
      </div>

      <div className="drivers-filters">
        <SearchBar
          placeholder="Search drivers..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="drivers-grid">
        {filteredDrivers.map((driver) => (
          <Card key={driver.id} className="driver-card">
            <div className="driver-card-header">
              <div className="driver-avatar">
                <User size={32} />
              </div>
              <Badge 
                variant={driver.status === 'Active' ? 'success' : driver.status === 'On Leave' ? 'warning' : 'default'}
              >
                {driver.status}
              </Badge>
            </div>

            <div className="driver-card-body">
              <h3 className="driver-name">{driver.name}</h3>
              <p className="driver-license">{driver.license}</p>

              <div className="driver-stats">
                <div className="driver-stat">
                  <Award size={16} />
                  <span>{driver.rating} Rating</span>
                </div>
                <div className="driver-stat">
                  <span className="driver-trips">{driver.trips} Trips</span>
                </div>
              </div>

              <div className="driver-contact">
                <div className="driver-contact-item">
                  <Phone size={14} />
                  <span>{driver.phone}</span>
                </div>
                <div className="driver-contact-item">
                  <Mail size={14} />
                  <span>{driver.email}</span>
                </div>
              </div>
            </div>

            <div className="driver-card-footer">
              <Button variant="secondary" size="sm" fullWidth onClick={() => setSelectedDriver(driver)}>
                View Profile
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Driver"
        size="md"
      >
        <form onSubmit={handleAddDriver} className="drivers-form">
          <Input
            label="Full Name"
            placeholder="John Doe"
            value={newDriver.name}
            onChange={(e) => setNewDriver({ ...newDriver, name: e.target.value })}
            icon={<User size={18} />}
            required
          />
          <Input
            label="Phone Number"
            type="tel"
            placeholder="+1 234-567-8900"
            value={newDriver.phone}
            onChange={(e) => setNewDriver({ ...newDriver, phone: e.target.value })}
            icon={<Phone size={18} />}
            required
          />
          <Input
            label="Email"
            type="email"
            placeholder="driver@transitops.com"
            value={newDriver.email}
            onChange={(e) => setNewDriver({ ...newDriver, email: e.target.value })}
            icon={<Mail size={18} />}
            required
          />
          <Input
            label="License Number"
            placeholder="DL-XXXXX"
            value={newDriver.license}
            onChange={(e) => setNewDriver({ ...newDriver, license: e.target.value })}
            required
          />
          <div className="drivers-form-actions">
            <Button type="button" variant="secondary" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Add Driver
            </Button>
          </div>
        </form>
      </Modal>

      {selectedDriver && (
        <Modal
          isOpen={!!selectedDriver}
          onClose={() => setSelectedDriver(null)}
          title="Driver Profile"
          size="md"
        >
          <div className="driver-profile">
            <div className="driver-profile-header">
              <div className="driver-avatar-large">
                <User size={48} />
              </div>
              <div>
                <h2>{selectedDriver.name}</h2>
                <p className="driver-profile-license">{selectedDriver.license}</p>
              </div>
            </div>
            <div className="driver-profile-stats">
              <div className="driver-profile-stat">
                <span className="stat-label">Rating</span>
                <span className="stat-value">{selectedDriver.rating}</span>
              </div>
              <div className="driver-profile-stat">
                <span className="stat-label">Total Trips</span>
                <span className="stat-value">{selectedDriver.trips}</span>
              </div>
              <div className="driver-profile-stat">
                <span className="stat-label">Status</span>
                <Badge variant={selectedDriver.status === 'Active' ? 'success' : 'default'}>
                  {selectedDriver.status}
                </Badge>
              </div>
            </div>
            <div className="driver-profile-contact">
              <div className="profile-contact-item">
                <Phone size={18} />
                <span>{selectedDriver.phone}</span>
              </div>
              <div className="profile-contact-item">
                <Mail size={18} />
                <span>{selectedDriver.email}</span>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
