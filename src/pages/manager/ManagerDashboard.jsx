import { DashboardLayout, Card, GoalList } from '../../components';
import { TeamPerformanceChart, GoalStatusPieChart } from '../../charts';
import { ROUTES, GOAL_STATUS } from '../../utils';

const NAV_LINKS = [
  { to: ROUTES.MANAGER, label: 'Team Overview' },
];

const MOCK_TEAM_PERFORMANCE = [
  { month: 'Jan', completion: 62, target: 70 },
  { month: 'Feb', completion: 68, target: 75 },
  { month: 'Mar', completion: 74, target: 80 },
  { month: 'Apr', completion: 81, target: 85 },
];

const MOCK_TEAM_STATUS = [
  { name: 'Completed', value: 18 },
  { name: 'In Progress', value: 24 },
  { name: 'Overdue', value: 5 },
];

const MOCK_TEAM_GOALS = [
  {
    id: '1',
    title: 'Increase NPS by 10%',
    status: GOAL_STATUS.IN_PROGRESS,
    progress: 55,
    description: 'Customer satisfaction initiative',
  },
  {
    id: '2',
    title: 'Ship v2 Dashboard',
    status: GOAL_STATUS.COMPLETED,
    progress: 100,
    description: 'Product launch milestone',
  },
];

export default function ManagerDashboard() {
  const teamSize = 12;
  const avgCompletion = 74;

  return (
    <DashboardLayout title="Manager Dashboard" links={NAV_LINKS}>
      <section className="dashboard__grid">
        <Card title="Team Members" value={teamSize} />
        <Card title="Active Goals" value={42} />
        <Card title="Avg Completion" value={`${avgCompletion}%`} />
        <Card title="Overdue" value={5} />
      </section>

      <section className="charts-row dashboard__section">
        <TeamPerformanceChart data={MOCK_TEAM_PERFORMANCE} />
        <GoalStatusPieChart
          data={MOCK_TEAM_STATUS}
          title="Team Goals by Status"
        />
      </section>

      <section className="dashboard__section">
        <h2 className="dashboard__section-title">Team Goals</h2>
        <GoalList goals={MOCK_TEAM_GOALS} emptyMessage="No team goals assigned." />
      </section>
    </DashboardLayout>
  );
}
