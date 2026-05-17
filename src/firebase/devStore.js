import { SEED_GOALS, DEMO_USERS } from './mockData';

export const COLLECTIONS = {
  USERS: 'users',
  GOALS: 'goals',
  TEAMS: 'teams',
};

const GOALS_STORAGE_KEY = 'atomquest-dev-goals';

const loadGoals = () => {
  try {
    const raw = localStorage.getItem(GOALS_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    localStorage.removeItem(GOALS_STORAGE_KEY);
  }
  return structuredClone(SEED_GOALS);
};

let goalsByUser = loadGoals();

const saveGoals = () => {
  localStorage.setItem(GOALS_STORAGE_KEY, JSON.stringify(goalsByUser));
};

const nextId = () => `goal-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

export const getDocument = async (collectionName, id) => {
  if (collectionName === COLLECTIONS.USERS) {
    return Object.values(DEMO_USERS).find((u) => u.uid === id) ?? null;
  }
  if (collectionName === COLLECTIONS.GOALS) {
    for (const goals of Object.values(goalsByUser)) {
      const found = goals.find((g) => g.id === id);
      if (found) return found;
    }
  }
  return null;
};

export const getCollection = async (collectionName, _constraints = []) => {
  if (collectionName !== COLLECTIONS.GOALS) return [];
  return Object.values(goalsByUser).flat();
};

export const getGoalsByUser = async (userId) => {
  if (!goalsByUser[userId]) {
    goalsByUser[userId] = [];
    saveGoals();
  }
  return [...goalsByUser[userId]].reverse();
};

export const createDocument = async (collectionName, data) => {
  if (collectionName !== COLLECTIONS.GOALS) return nextId();

  const { userId, ...rest } = data;
  const goal = {
    id: nextId(),
    userId,
    ...rest,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  if (!goalsByUser[userId]) goalsByUser[userId] = [];
  goalsByUser[userId].push(goal);
  saveGoals();
  return goal.id;
};

export const updateDocument = async (collectionName, id, data) => {
  if (collectionName !== COLLECTIONS.GOALS) return;

  for (const userId of Object.keys(goalsByUser)) {
    const index = goalsByUser[userId].findIndex((g) => g.id === id);
    if (index !== -1) {
      goalsByUser[userId][index] = {
        ...goalsByUser[userId][index],
        ...data,
        updatedAt: new Date().toISOString(),
      };
      saveGoals();
      return;
    }
  }
};

export const deleteDocument = async (collectionName, id) => {
  if (collectionName !== COLLECTIONS.GOALS) return;

  for (const userId of Object.keys(goalsByUser)) {
    goalsByUser[userId] = goalsByUser[userId].filter((g) => g.id !== id);
  }
  saveGoals();
};
