import { isDevMode } from './devMode';
import * as devStore from './devStore';
import { where, orderBy } from 'firebase/firestore';
import {
  COLLECTIONS,
  getCollection,
  getDocument,
  createDocument,
  updateDocument,
  deleteDocument,
} from './firestore';

export const getGoalsByUser = (userId) =>
  isDevMode()
    ? devStore.getGoalsByUser(userId)
    : getCollection(COLLECTIONS.GOALS, [
        where('userId', '==', userId),
        orderBy('createdAt', 'desc'),
      ]);

export const getGoalsByTeam = (teamId) =>
  getCollection(COLLECTIONS.GOALS, [
    where('teamId', '==', teamId),
    orderBy('createdAt', 'desc'),
  ]);

export const getAllGoals = () =>
  getCollection(COLLECTIONS.GOALS, [orderBy('createdAt', 'desc')]);

export const getGoalById = (goalId) =>
  getDocument(COLLECTIONS.GOALS, goalId);

export const createGoal = (goalData) =>
  createDocument(COLLECTIONS.GOALS, goalData);

export const updateGoal = (goalId, updates) =>
  updateDocument(COLLECTIONS.GOALS, goalId, updates);

export const deleteGoal = (goalId) =>
  deleteDocument(COLLECTIONS.GOALS, goalId);
