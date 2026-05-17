import { formatStatusLabel } from '../../utils';

export default function GoalCard({ goal }) {
  const statusClass = `goal-card__status goal-card__status--${goal.status}`;

  return (
    <article className="goal-card">
      <div className="goal-card__header">
        <h3 className="goal-card__title">{goal.title}</h3>
        <span className={statusClass}>{formatStatusLabel(goal.status)}</span>
      </div>
      {goal.description && (
        <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
          {goal.description}
        </p>
      )}
      <div className="goal-card__progress">
        <div
          className="goal-card__progress-bar"
          style={{ width: `${goal.progress ?? 0}%` }}
        />
      </div>
    </article>
  );
}
