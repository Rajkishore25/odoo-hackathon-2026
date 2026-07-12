import { useState } from 'react';
import { Plus, Wrench, Calendar, AlertTriangle } from 'lucide-react';
import Card from '../../components/Card';
import Button from '../../components/Button';
import SearchBar from '../../components/SearchBar';
import Table from '../../components/Table';
import Badge from '../../components/Badge';
import Modal from '../../components/Modal';
import Input from '../../components/Input';
import Select from '../../components/Select';
import Textarea from '../../components/Textarea';
import './Maintenance.css';

const maintenanceData = [
  { id: 'MNT-001', vehicle: 'TRK-001', type: 'Oil Change', status: 'Completed', dueDate: '2024-01-20', completedDate: '2024-01-18', priority: 'Medium', cost: '$85' },
  { id: 'MNT-002', vehicle: 'TRK-007', type: 'Brake Inspection', status: 'Scheduled', dueDate: '2024-01-25', completedDate: '-', priority: 'High', cost: '$250' },
  { id: 'MNT-003', vehicle: 'TRK-015', type: 'Tire Replacement', status: 'Scheduled', dueDate: '2024-01-30', completedDate: '-', priority: 'Low', cost: '$600' },
  { id: 'MNT-004', vehicle: 'TRK-022', type: 'Engine Check', status: 'In Progress', dueDate: '2024-02-05', completedDate: '-', priority: 'Low', cost: '$150' },
  { id: 'MNT-005', vehicle: 'TRK-005', type: 'Transmission Service', status: 'Completed', dueDate: '2024-01-15', completedDate: '2024-01-14', priority: 'High', cost: '$450' }
];

const vehicleOptions = [
  { label: 'TRK-001', value: 'TRK-001' },
  { label: 'TRK-005', value: 'TRK-005' },
  { label: 'TRK-007', value: 'TRK-007' }
];

const maintenanceTypeOptions = [
  { label: 'Oil Change', value: 'Oil Change' },
  { label: 'Brake Inspection', value: 'Brake Inspection' },
  { label: 'Tire Replacement', value: 'Tire Replacement' },
  { label: 'Engine Check', value: 'Engine Check' }
];

const priorityOptions = [
  { label: 'Low', value: 'Low' },
  { label: 'Medium', value: 'Medium' },
  { label: 'High', value: 'High' }
];

export default function Maintenance() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newMaintenance, setNewMaintenance] = useState({
    vehicle: '',
    type: '',
    dueDate: '',
    priority: '',
    estimatedCost: '',
    notes: ''
  });

  const columns = [
    { label: 'ID', key: 'id', render: (row) => <span className="maintenance-id">{row.id}</span> },
    { label: 'Vehicle', key: 'vehicle' },
    { label: 'Type', key: 'type' },
    { 
      label: 'Status', 
      key: 'status',
      render: (row) => (
        <Badge 
          variant={
            row.status === 'Completed' ? 'success' : 
            row.status === 'In Progress' ? 'info' : 
            'warning'
          }
        >
          {row.status}
        </Badge>
      )
    },
    { 
      label: 'Priority', 
      key: 'priority',
      render: (row) => (
        <Badge 
          variant={
            row.priority === 'High' ? 'danger' : 
            row.priority === 'Medium' ? 'warning' : 
            'default'
          }
          size="sm"
        >
          {row.priority}
        </Badge>
      )
    },
    { label: 'Due Date', key: 'dueDate' },
    { label: 'Completed', key: 'completedDate' },
    { label: 'Cost', key: 'cost' }
  ];

  const filteredMaintenance = maintenanceData.filter(item =>
    item.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.vehicle.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddMaintenance = (e) => {
    e.preventDefault();
    console.log('Adding maintenance:', newMaintenance);
    setIsAddModalOpen(false);
    setNewMaintenance({ vehicle: '', type: '', dueDate: '', priority: '', estimatedCost: '', notes: '' });
  };

  const upcomingCount = maintenanceData.filter(m => m.status === 'Scheduled').length;
  const highPriorityCount = maintenanceData.filter(m => m.priority === 'High' && m.status !== 'Completed').length;

  return (
    <div className="maintenance">
      <div className="maintenance-header">
        <div>
          <h1 className="maintenance-title">Maintenance Management</h1>
          <p className="maintenance-subtitle">Schedule and track vehicle maintenance</p>
        </div>
        <Button variant="primary" icon={<Plus size={18} />} onClick={() => setIsAddModalOpen(true)}>
          Schedule Maintenance
        </Button>
      </div>

      <div className="maintenance-stats">
        <Card className="maintenance-stat-card">
          <div className="stat-icon-wrapper" style={{ background: 'rgba(59, 130, 246, 0.15)' }}>
            <Calendar size={24} style={{ color: '#3B82F6' }} />
          </div>
          <div className="stat-info">
            <h3 className="stat-number">{upcomingCount}</h3>
            <p className="stat-text">Upcoming Services</p>
          </div>
        </Card>
        <Card className="maintenance-stat-card">
          <div className="stat-icon-wrapper" style={{ background: 'rgba(239, 68, 68, 0.15)' }}>
            <AlertTriangle size={24} style={{ color: '#EF4444' }} />
          </div>
          <div className="stat-info">
            <h3 className="stat-number">{highPriorityCount}</h3>
            <p className="stat-text">High Priority</p>
          </div>
        </Card>
        <Card className="maintenance-stat-card">
          <div className="stat-icon-wrapper" style={{ background: 'rgba(16, 185, 129, 0.15)' }}>
            <Wrench size={24} style={{ color: '#10B981' }} />
          </div>
          <div className="stat-info">
            <h3 className="stat-number">{maintenanceData.filter(m => m.status === 'Completed').length}</h3>
            <p className="stat-text">Completed</p>
          </div>
        </Card>
      </div>

      <Card className="maintenance-card">
        <div className="maintenance-filters">
          <SearchBar
            placeholder="Search maintenance records..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <Table
          columns={columns}
          data={filteredMaintenance}
          onRowClick={(row) => console.log('Clicked:', row)}
        />
      </Card>

      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Schedule Maintenance"
        size="md"
      >
        <form onSubmit={handleAddMaintenance} className="maintenance-form">
          <Select
            label="Vehicle"
            options={vehicleOptions}
            value={newMaintenance.vehicle}
            onChange={(e) => setNewMaintenance({ ...newMaintenance, vehicle: e.target.value })}
            required
          />
          <Select
            label="Maintenance Type"
            options={maintenanceTypeOptions}
            value={newMaintenance.type}
            onChange={(e) => setNewMaintenance({ ...newMaintenance, type: e.target.value })}
            required
          />
          <Input
            label="Due Date"
            type="date"
            value={newMaintenance.dueDate}
            onChange={(e) => setNewMaintenance({ ...newMaintenance, dueDate: e.target.value })}
            icon={<Calendar size={18} />}
            required
          />
          <Select
            label="Priority"
            options={priorityOptions}
            value={newMaintenance.priority}
            onChange={(e) => setNewMaintenance({ ...newMaintenance, priority: e.target.value })}
            required
          />
          <Input
            label="Estimated Cost"
            type="number"
            placeholder="0"
            value={newMaintenance.estimatedCost}
            onChange={(e) => setNewMaintenance({ ...newMaintenance, estimatedCost: e.target.value })}
          />
          <Textarea
            label="Notes"
            placeholder="Additional details..."
            value={newMaintenance.notes}
            onChange={(e) => setNewMaintenance({ ...newMaintenance, notes: e.target.value })}
            rows={3}
          />
          <div className="maintenance-form-actions">
            <Button type="button" variant="secondary" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Schedule
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
