import { useState } from 'react';
import { Plus, Fuel, DollarSign, TrendingUp } from 'lucide-react';
import Card from '../../components/Card';
import Button from '../../components/Button';
import SearchBar from '../../components/SearchBar';
import Table from '../../components/Table';
import Badge from '../../components/Badge';
import Modal from '../../components/Modal';
import Input from '../../components/Input';
import Select from '../../components/Select';
import './Expenses.css';

const expensesData = [
  { id: 'EXP-001', vehicle: 'TRK-001', type: 'Fuel', amount: '$125.50', date: '2024-01-24', category: 'Operational' },
  { id: 'EXP-002', vehicle: 'TRK-005', type: 'Maintenance', amount: '$450.00', date: '2024-01-23', category: 'Maintenance' },
  { id: 'EXP-003', vehicle: 'TRK-012', type: 'Fuel', amount: '$98.75', date: '2024-01-24', category: 'Operational' },
  { id: 'EXP-004', vehicle: 'TRK-008', type: 'Repair', amount: '$675.00', date: '2024-01-22', category: 'Maintenance' },
  { id: 'EXP-005', vehicle: 'TRK-015', type: 'Fuel', amount: '$142.30', date: '2024-01-25', category: 'Operational' },
  { id: 'EXP-006', vehicle: 'TRK-007', type: 'Insurance', amount: '$1,250.00', date: '2024-01-20', category: 'Insurance' }
];

const vehicleOptions = [
  { label: 'TRK-001', value: 'TRK-001' },
  { label: 'TRK-005', value: 'TRK-005' },
  { label: 'TRK-012', value: 'TRK-012' }
];

const expenseTypeOptions = [
  { label: 'Fuel', value: 'Fuel' },
  { label: 'Maintenance', value: 'Maintenance' },
  { label: 'Repair', value: 'Repair' },
  { label: 'Insurance', value: 'Insurance' }
];

export default function Expenses() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newExpense, setNewExpense] = useState({
    vehicle: '',
    type: '',
    amount: '',
    date: ''
  });

  const columns = [
    { label: 'ID', key: 'id', render: (row) => <span className="expense-id">{row.id}</span> },
    { label: 'Vehicle', key: 'vehicle' },
    { label: 'Type', key: 'type' },
    { label: 'Amount', key: 'amount', render: (row) => <span className="expense-amount">{row.amount}</span> },
    { label: 'Date', key: 'date' },
    { 
      label: 'Category', 
      key: 'category',
      render: (row) => (
        <Badge 
          variant={
            row.category === 'Operational' ? 'info' : 
            row.category === 'Maintenance' ? 'warning' : 
            'default'
          }
          size="sm"
        >
          {row.category}
        </Badge>
      )
    }
  ];

  const filteredExpenses = expensesData.filter(expense =>
    expense.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    expense.vehicle.toLowerCase().includes(searchTerm.toLowerCase()) ||
    expense.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddExpense = (e) => {
    e.preventDefault();
    console.log('Adding expense:', newExpense);
    setIsAddModalOpen(false);
    setNewExpense({ vehicle: '', type: '', amount: '', date: '' });
  };

  const totalExpenses = expensesData.reduce((sum, exp) => sum + parseFloat(exp.amount.replace(/[$,]/g, '')), 0);
  const fuelExpenses = expensesData.filter(e => e.type === 'Fuel').reduce((sum, exp) => sum + parseFloat(exp.amount.replace(/[$,]/g, '')), 0);

  return (
    <div className="expenses">
      <div className="expenses-header">
        <div>
          <h1 className="expenses-title">Fuel & Expenses</h1>
          <p className="expenses-subtitle">Track and manage operational costs</p>
        </div>
        <Button variant="primary" icon={<Plus size={18} />} onClick={() => setIsAddModalOpen(true)}>
          Add Expense
        </Button>
      </div>

      <div className="expenses-stats">
        <Card className="expense-stat-card">
          <div className="stat-icon-wrapper" style={{ background: 'rgba(245, 158, 11, 0.15)' }}>
            <DollarSign size={24} style={{ color: '#F59E0B' }} />
          </div>
          <div className="stat-info">
            <h3 className="stat-number">${totalExpenses.toFixed(2)}</h3>
            <p className="stat-text">Total Expenses</p>
            <Badge variant="success" size="sm">+12.5%</Badge>
          </div>
        </Card>
        <Card className="expense-stat-card">
          <div className="stat-icon-wrapper" style={{ background: 'rgba(59, 130, 246, 0.15)' }}>
            <Fuel size={24} style={{ color: '#3B82F6' }} />
          </div>
          <div className="stat-info">
            <h3 className="stat-number">${fuelExpenses.toFixed(2)}</h3>
            <p className="stat-text">Fuel Costs</p>
            <Badge variant="info" size="sm">This Month</Badge>
          </div>
        </Card>
        <Card className="expense-stat-card">
          <div className="stat-icon-wrapper" style={{ background: 'rgba(16, 185, 129, 0.15)' }}>
            <TrendingUp size={24} style={{ color: '#10B981' }} />
          </div>
          <div className="stat-info">
            <h3 className="stat-number">${(totalExpenses / expensesData.length).toFixed(2)}</h3>
            <p className="stat-text">Avg per Vehicle</p>
          </div>
        </Card>
      </div>

      <Card className="expenses-card">
        <div className="expenses-filters">
          <SearchBar
            placeholder="Search expenses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <Table
          columns={columns}
          data={filteredExpenses}
          onRowClick={(row) => console.log('Clicked:', row)}
        />
      </Card>

      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add Expense"
        size="md"
      >
        <form onSubmit={handleAddExpense} className="expenses-form">
          <Select
            label="Vehicle"
            options={vehicleOptions}
            value={newExpense.vehicle}
            onChange={(e) => setNewExpense({ ...newExpense, vehicle: e.target.value })}
            required
          />
          <Select
            label="Expense Type"
            options={expenseTypeOptions}
            value={newExpense.type}
            onChange={(e) => setNewExpense({ ...newExpense, type: e.target.value })}
            required
          />
          <Input
            label="Amount"
            type="number"
            placeholder="0.00"
            value={newExpense.amount}
            onChange={(e) => setNewExpense({ ...newExpense, amount: e.target.value })}
            icon={<DollarSign size={18} />}
            required
          />
          <Input
            label="Date"
            type="date"
            value={newExpense.date}
            onChange={(e) => setNewExpense({ ...newExpense, date: e.target.value })}
            required
          />
          <div className="expenses-form-actions">
            <Button type="button" variant="secondary" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Add Expense
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
