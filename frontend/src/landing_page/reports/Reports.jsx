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

export default function Reports() {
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
                <Button variant="secondary" size="sm" icon={<Download size={16} />}>
                  PDF
                </Button>
                <Button variant="secondary" size="sm" icon={<Download size={16} />}>
                  CSV
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <div className="reports-charts">
        <Card title="Revenue Trend" className="chart-card">
          <div className="chart-placeholder">
            <TrendingUp size={48} />
            <p>Revenue chart visualization</p>
          </div>
        </Card>

        <Card title="Expense Breakdown" className="chart-card">
          <div className="chart-placeholder">
            <BarChart3 size={48} />
            <p>Expense distribution chart</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
