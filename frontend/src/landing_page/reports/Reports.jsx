import { FileText, Download, TrendingUp, BarChart3 } from 'lucide-react';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Badge from '../../components/Badge';
import './Reports.css';

const reportTypes = [
  { title: 'Fleet Utilization Report', description: 'Vehicle usage and efficiency metrics', period: 'Last 30 days', status: 'Ready' },
  { title: 'Expense Analysis', description: 'Cost breakdown by category and vehicle', period: 'Last 90 days', status: 'Ready' },
  { title: 'Driver Performance', description: 'Safety scores and trip completion rates', period: 'Last 30 days', status: 'Ready' },
  { title: 'Maintenance Summary', description: 'Service history and upcoming needs', period: 'Last 60 days', status: 'Processing' }
];

const quickStats = [
  { label: 'Total Revenue', value: '$254,890', change: '+18.2%', trend: 'up' },
  { label: 'Operating Costs', value: '$87,340', change: '+5.4%', trend: 'up' },
  { label: 'Net Profit', value: '$167,550', change: '+24.8%', trend: 'up' },
  { label: 'Avg Trip Cost', value: '$342', change: '-2.1%', trend: 'down' }
];

// Revenue trend data
const revenueData = [
  { month: 'Jan', value: 45000 },
  { month: 'Feb', value: 52000 },
  { month: 'Mar', value: 48000 },
  { month: 'Apr', value: 61000 },
  { month: 'May', value: 55000 },
  { month: 'Jun', value: 72000 },
];

// Expense breakdown data
const expenseData = [
  { label: 'Fuel', value: 35, amount: '$30,660' },
  { label: 'Maintenance', value: 28, amount: '$24,530' },
  { label: 'Insurance', value: 18, amount: '$15,759' },
  { label: 'Salary', value: 15, amount: '$13,103' },
  { label: 'Miscellaneous', value: 4, amount: '$3,499' },
];

// Simple bar chart component
function BarChart({ data, maxValue = 100 }) {
  const max = Math.max(...data.map(d => d.value));
  
  return (
    <div className="chart-bars">
      {data.map((item, index) => (
        <div key={index} className="chart-bar-item">
          <div className="chart-bar-wrapper">
            <div 
              className="chart-bar" 
              style={{ height: `${(item.value / max) * 100}%` }}
            ></div>
          </div>
          <span className="chart-bar-label">{item.month}</span>
          <span className="chart-bar-value">${(item.value / 1000).toFixed(0)}k</span>
        </div>
      ))}
    </div>
  );
}

// Simple pie chart component (using CSS circles)
function PieChart({ data }) {
  let cumulativePercent = 0;
  const colors = ['#F59E0B', '#10B981', '#3B82F6', '#8B5CF6', '#EF4444'];
  
  return (
    <div className="expense-breakdown">
      <div className="pie-chart">
        {data.map((item, index) => {
          const startAngle = (cumulativePercent / 100) * 360;
          const endAngle = ((cumulativePercent + item.value) / 100) * 360;
          cumulativePercent += item.value;
          
          return (
            <div 
              key={index} 
              className="pie-segment"
              style={{
                background: colors[index],
                '--start-angle': `${startAngle}deg`,
                '--end-angle': `${endAngle}deg`,
              } as React.CSSProperties}
            ></div>
          );
        })}
      </div>
      
      <div className="pie-legend">
        {data.map((item, index) => (
          <div key={index} className="legend-item">
            <div 
              className="legend-color" 
              style={{ background: colors[index] }}
            ></div>
            <div className="legend-info">
              <span className="legend-label">{item.label}</span>
              <span className="legend-value">{item.value}% ({item.amount})</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Reports() {
  const handleExportPDF = () => {
    alert('PDF export will be implemented with a library like jsPDF');
  };

  const handleExportCSV = () => {
    alert('CSV export functionality will download your data');
  };

  return (
    <div className="reports">
      <div className="reports-header">
        <div>
          <h1 className="reports-title">Reports & Analytics</h1>
          <p className="reports-subtitle">Generate and download detailed reports</p>
        </div>
        <Button variant="primary" icon={<BarChart3 size={18} />}>
          View Dashboard
        </Button>
      </div>

      <div className="reports-stats">
        {quickStats.map((stat, index) => (
          <Card key={index} className="report-stat-card">
            <div className="report-stat-header">
              <h4 className="report-stat-label">{stat.label}</h4>
              <Badge variant={stat.trend === 'up' ? 'success' : 'danger'} size="sm">
                {stat.change}
              </Badge>
            </div>
            <div className="report-stat-value">{stat.value}</div>
          </Card>
        ))}
      </div>

      <Card title="Available Reports" className="reports-card">
        <div className="reports-list">
          {reportTypes.map((report, index) => (
            <div key={index} className="report-item">
              <div className="report-icon">
                <FileText size={24} />
              </div>
              <div className="report-info">
                <h3 className="report-title">{report.title}</h3>
                <p className="report-description">{report.description}</p>
                <div className="report-meta">
                  <span className="report-period">{report.period}</span>
                  <Badge 
                    variant={report.status === 'Ready' ? 'success' : 'warning'}
                    size="sm"
                  >
                    {report.status}
                  </Badge>
                </div>
              </div>
              <div className="report-actions">
                <Button 
                  variant="secondary" 
                  size="sm" 
                  icon={<Download size={16} />}
                  onClick={handleExportPDF}
                >
                  PDF
                </Button>
                <Button 
                  variant="secondary" 
                  size="sm" 
                  icon={<Download size={16} />}
                  onClick={handleExportCSV}
                >
                  CSV
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <div className="reports-charts">
        <Card title="Revenue Trend (Last 6 Months)" className="chart-card">
          <BarChart data={revenueData} />
        </Card>

        <Card title="Expense Breakdown" className="chart-card">
          <PieChart data={expenseData} />
        </Card>
      </div>
    </div>
  );
}
