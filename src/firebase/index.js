export { default as firebaseApp, auth, db } from './config';
export { isDevMode } from './devMode';
export { DEMO_ACCOUNTS } from './mockData';
export { login, register, logout, subscribeToAuth } from './auth';
export {
  COLLECTIONS,
  getDocument,
  getCollection,
  createDocument,
  updateDocument,
  deleteDocument,
} from './firestore';
export {
  getGoalsByUser,
  getGoalsByTeam,
  getAllGoals,
  getGoalById,
  createGoal,
  updateGoal,
  deleteGoal,
} from './goals';
