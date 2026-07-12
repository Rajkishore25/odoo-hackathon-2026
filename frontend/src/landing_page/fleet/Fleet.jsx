import { useState } from 'react';
import { Plus, Filter, Download } from 'lucide-react';
import Card from '../../components/Card';
import Button from '../../components/Button';
import SearchBar from '../../components/SearchBar';
import Table from '../../components/Table';
import Badge from '../../components/Badge';
import Modal from '../../components/Modal';
import Input from '../../components/Input';
import Select from '../../components/Select';
import Pagination from '../../components/Pagination';
import './Fleet.css';

const vehiclesData = [
  { id: 'TRK-001', model: 'Ford F-150', year: 2022, status: 'Active', driver: 'John Doe', mileage: '45,230', lastService: '2024-01-15' },
  { id: 'TRK-002', model: 'Chevrolet Silverado', year: 2021, status: 'Active', driver: 'Jane Smith', mileage: '38,120', lastService: '2024-01-10' },
  { id: 'TRK-003', model: 'Ram 1500', year: 2023, status: 'Maintenance', driver: 'Unassigned', mileage: '12,450', lastService: '2024-01-20' },
  { id: 'TRK-004', model: 'Toyota Tundra', year: 2022, status: 'Active', driver: 'Mike Johnson', mileage: '52,890', lastService: '2024-01-05' },
  { id: 'TRK-005', model: 'GMC Sierra', year: 2021, status: 'Idle', driver: 'Unassigned', mileage: '67,340', lastService: '2023-12-28' },
  { id: 'TRK-006', model: 'Nissan Titan', year: 2023, status: 'Active', driver: 'Sarah Williams', mileage: '8,900', lastService: '2024-01-18' },
];

const statusOptions = [
  { label: 'All Status', value: '' },
  { label: 'Active', value: 'Active' },
  { label: 'Idle', value: 'Idle' },
  { label: 'Maintenance', value: 'Maintenance' }
];

export default function Fleet() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [newVehicle, setNewVehicle] = useState({
    id: '',
    model: '',
    year: '',
    mileage: ''
  });

  const columns = [
    { label: 'Vehicle ID', key: 'id', render: (row) => <span className="vehicle-id">{row.id}</span> },
    { label: 'Model', key: 'model' },
    { label: 'Year', key: 'year' },
    { 
      label: 'Status', 
      key: 'status',
      render: (row) => (
        <Badge 
          variant={
            row.status === 'Active' ? 'success' : 
            row.status === 'Maintenance' ? 'warning' : 
            'default'
          }
        >
          {row.status}
        </Badge>
      )
    },
    { label: 'Driver', key: 'driver' },
    { label: 'Mileage', key: 'mileage' },
    { label: 'Last Service', key: 'lastService' }
  ];

  const filteredVehicles = vehiclesData.filter(vehicle => {
    const matchesSearch = vehicle.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vehicle.model.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !statusFilter || vehicle.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleAddVehicle = (e) => {
    e.preventDefault();
    console.log('Adding vehicle:', newVehicle);
    setIsAddModalOpen(false);
    setNewVehicle({ id: '', model: '', year: '', mileage: '' });
  };

  return (
    <div className="fleet">
      <div className="fleet-header">
        <div>
          <h1 className="fleet-title">Fleet Management</h1>
          <p className="fleet-subtitle">Manage and monitor your vehicle fleet</p>
        </div>
        <Button variant="primary" icon={<Plus size={18} />} onClick={() => setIsAddModalOpen(true)}>
          Add Vehicle
        </Button>
      </div>

      <Card className="fleet-card">
        <div className="fleet-filters">
          <SearchBar
            placeholder="Search vehicles..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <div className="fleet-filter-group">
            <Select
              options={statusOptions}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              placeholder="Filter by status"
            />
            <Button variant="secondary" icon={<Filter size={18} />}>
              More Filters
            </Button>
            <Button variant="secondary" icon={<Download size={18} />}>
              Export
            </Button>
          </div>
        </div>

        <Table
          columns={columns}
          data={filteredVehicles}
          onRowClick={(row) => console.log('Clicked:', row)}
        />

        <Pagination
          currentPage={currentPage}
          totalPages={5}
          onPageChange={setCurrentPage}
        />
      </Card>

      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Vehicle"
        size="md"
      >
        <form onSubmit={handleAddVehicle} className="fleet-form">
          <Input
            label="Vehicle ID"
            placeholder="TRK-XXX"
            value={newVehicle.id}
            onChange={(e) => setNewVehicle({ ...newVehicle, id: e.target.value })}
            required
          />
          <Input
            label="Model"
            placeholder="Ford F-150"
            value={newVehicle.model}
            onChange={(e) => setNewVehicle({ ...newVehicle, model: e.target.value })}
            required
          />
          <Input
            label="Year"
            type="number"
            placeholder="2023"
            value={newVehicle.year}
            onChange={(e) => setNewVehicle({ ...newVehicle, year: e.target.value })}
            required
          />
          <Input
            label="Current Mileage"
            placeholder="0"
            value={newVehicle.mileage}
            onChange={(e) => setNewVehicle({ ...newVehicle, mileage: e.target.value })}
            required
          />
          <div className="fleet-form-actions">
            <Button type="button" variant="secondary" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Add Vehicle
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
