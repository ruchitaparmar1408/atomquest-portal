import { DashboardLayout, Card } from '../../components';
import {
  GoalProgressChart,
  TeamPerformanceChart,
  GoalStatusPieChart,
} from '../../charts';
import { ROUTES } from '../../utils';

const NAV_LINKS = [
  { to: ROUTES.ADMIN, label: 'Organization' },
];

const MOCK_ORG_PROGRESS = [
  { name: 'Engineering', progress: 78 },
  { name: 'Sales', progress: 65 },
  { name: 'Marketing', progress: 82 },
  { name: 'HR', progress: 71 },
];

const MOCK_ORG_PERFORMANCE = [
  { month: 'Jan', completion: 58, target: 65 },
  { month: 'Feb', completion: 64, target: 70 },
  { month: 'Mar', completion: 71, target: 75 },
  { month: 'Apr', completion: 76, target: 80 },
];

const MOCK_ORG_STATUS = [
  { name: 'Completed', value: 120 },
  { name: 'In Progress', value: 85 },
  { name: 'Not Started', value: 30 },
  { name: 'Overdue', value: 15 },
];

export default function AdminDashboard() {
  return (
    <DashboardLayout title="Admin Dashboard" links={NAV_LINKS}>
      <section className="dashboard__grid">
        <Card title="Total Users" value={248} />
        <Card title="Departments" value={6} />
        <Card title="Org Goals" value={250} />
        <Card title="Completion Rate" value="68%" />
      </section>

      <section className="charts-row dashboard__section">
        <GoalProgressChart
          data={MOCK_ORG_PROGRESS}
          title="Department Progress"
        />
        <TeamPerformanceChart
          data={MOCK_ORG_PERFORMANCE}
          title="Organization Performance"
        />
        <GoalStatusPieChart
          data={MOCK_ORG_STATUS}
          title="All Goals by Status"
        />
      </section>

      <section className="dashboard__section">
        <h2 className="dashboard__section-title">Quick Actions</h2>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9375rem' }}>
          Manage users, departments, and organization-wide goal policies from
          here during the hackathon build-out.
        </p>
      </section>
    </DashboardLayout>
  );
}
