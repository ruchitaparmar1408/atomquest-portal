import { useState } from 'react';
import { Button } from '../common';
import { GOAL_STATUS, GOAL_PRIORITY, isValidGoalTitle } from '../../utils';

const initialState = {
  title: '',
  description: '',
  status: GOAL_STATUS.NOT_STARTED,
  priority: GOAL_PRIORITY.MEDIUM,
  progress: 0,
};

export default function GoalForm({ onSubmit, initialValues = {}, submitLabel = 'Save Goal' }) {
  const [form, setForm] = useState({ ...initialState, ...initialValues });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === 'progress' ? Number(value) : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValidGoalTitle(form.title)) {
      setError('Title must be at least 3 characters.');
      return;
    }
    setError('');
    onSubmit?.(form);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Enter goal title"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={3}
          placeholder="Optional description"
        />
      </div>

      <div className="form-group">
        <label htmlFor="status">Status</label>
        <select id="status" name="status" value={form.status} onChange={handleChange}>
          {Object.values(GOAL_STATUS).map((status) => (
            <option key={status} value={status}>
              {status.replace(/_/g, ' ')}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="priority">Priority</label>
        <select id="priority" name="priority" value={form.priority} onChange={handleChange}>
          {Object.values(GOAL_PRIORITY).map((priority) => (
            <option key={priority} value={priority}>
              {priority}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="progress">Progress (%)</label>
        <input
          id="progress"
          name="progress"
          type="number"
          min={0}
          max={100}
          value={form.progress}
          onChange={handleChange}
        />
      </div>

      {error && <p className="form-error">{error}</p>}

      <Button type="submit">{submitLabel}</Button>
    </form>
  );
}
