export const isValidEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const isValidPassword = (password) => password.length >= 6;

export const isValidGoalTitle = (title) =>
  typeof title === 'string' && title.trim().length >= 3;

export const isValidProgress = (progress) =>
  typeof progress === 'number' && progress >= 0 && progress <= 100;
