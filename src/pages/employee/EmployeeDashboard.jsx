import { DashboardLayout, Card, GoalList, GoalForm, LoadingSpinner } from '../../components';
import { GoalProgressChart, GoalStatusPieChart } from '../../charts';
import { useAuth, useGoals } from '../../hooks';
import { ROUTES, GOAL_STATUS } from '../../utils';

const NAV_LINKS = [{ to: ROUTES.EMPLOYEE, label: 'My Goals' }];

const MOCK_PROGRESS = [
  { name: 'Q1 OKR', progress: 72 },
  { name: 'Skill Dev', progress: 45 },
  { name: 'Project X', progress: 90 },
];

const MOCK_STATUS = [
  { name: 'Completed', value: 4 },
  { name: 'In Progress', value: 6 },
  { name: 'Not Started', value: 2 },
];

export default function EmployeeDashboard() {
  const { user } = useAuth();
  const { goals, loading, addGoal } = useGoals(user?.uid);

  const completed = goals.filter((g) => g.status === GOAL_STATUS.COMPLETED).length;

  const handleCreateGoal = async (formData) => {
    await addGoal({
      ...formData,
      userId: user.uid,
    });
  };

  return (
    <DashboardLayout title="Employee Dashboard" links={NAV_LINKS}>
      <section className="dashboard__grid">
        <Card title="Total Goals" value={goals.length} />
        <Card title="Completed" value={completed} />
        <Card title="In Progress" value={goals.length - completed} />
      </section>

      <section className="charts-row dashboard__section">
        <GoalProgressChart data={MOCK_PROGRESS} />
        <GoalStatusPieChart data={MOCK_STATUS} />
      </section>

      <section className="dashboard__section">
        <h2 className="dashboard__section-title">Create a Goal</h2>
        <GoalForm onSubmit={handleCreateGoal} submitLabel="Add Goal" />
      </section>

      <section className="dashboard__section">
        <h2 className="dashboard__section-title">My Goals</h2>
        {loading ? <LoadingSpinner /> : <GoalList goals={goals} />}
      </section>
    </DashboardLayout>
  );
}
