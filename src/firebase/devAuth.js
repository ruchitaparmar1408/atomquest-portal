import { DEMO_USERS } from './mockData';

const STORAGE_KEY = 'atomquest-dev-auth';

let currentUser = null;
const listeners = new Set();

const persist = () => {
  if (currentUser) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ email: currentUser.email }));
  } else {
    localStorage.removeItem(STORAGE_KEY);
  }
};

const restore = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const { email } = JSON.parse(raw);
    const profile = DEMO_USERS[email?.toLowerCase()];
    if (profile) {
      currentUser = { uid: profile.uid, email: profile.email };
    }
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }
};

const notify = () => {
  listeners.forEach((cb) => cb(currentUser));
};

restore();

export const login = async (email, password) => {
  const profile = DEMO_USERS[email?.toLowerCase()];
  if (!profile) {
    throw new Error(
      'Use a demo account: employee@demo.com, manager@demo.com, or admin@demo.com'
    );
  }
  if (!password || password.length < 6) {
    throw new Error('Password must be at least 6 characters.');
  }
  currentUser = { uid: profile.uid, email: profile.email };
  persist();
  notify();
  return { user: currentUser };
};

export const register = async (email, password) => login(email, password);

export const logout = async () => {
  currentUser = null;
  persist();
  notify();
};

export const subscribeToAuth = (callback) => {
  listeners.add(callback);
  callback(currentUser);
  return () => listeners.delete(callback);
};
