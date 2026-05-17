import GoalCard from './GoalCard';

export default function GoalList({ goals = [], emptyMessage = 'No goals yet.' }) {
  if (!goals.length) {
    return (
      <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9375rem' }}>
        {emptyMessage}
      </p>
    );
  }

  return (
    <div className="goal-list">
      {goals.map((goal) => (
        <GoalCard key={goal.id} goal={goal} />
      ))}
    </div>
  );
}
