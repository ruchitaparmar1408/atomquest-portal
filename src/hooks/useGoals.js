import { useState, useEffect, useCallback } from 'react';
import { getGoalsByUser, createGoal, updateGoal, deleteGoal } from '../firebase';

export function useGoals(userId) {
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchGoals = useCallback(async () => {
    if (!userId) {
      setGoals([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const data = await getGoalsByUser(userId);
      setGoals(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchGoals();
  }, [fetchGoals]);

  const addGoal = async (goalData) => {
    const id = await createGoal({ ...goalData, userId });
    await fetchGoals();
    return id;
  };

  const editGoal = async (goalId, updates) => {
    await updateGoal(goalId, updates);
    await fetchGoals();
  };

  const removeGoal = async (goalId) => {
    await deleteGoal(goalId);
    await fetchGoals();
  };

  return {
    goals,
    loading,
    error,
    addGoal,
    editGoal,
    removeGoal,
    refetch: fetchGoals,
  };
}
