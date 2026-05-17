const PLACEHOLDER_VALUES = new Set([
  '',
  'your_api_key',
  'your_project_id',
  'your_project.firebaseapp.com',
  'your_project.appspot.com',
  'your_sender_id',
  'your_app_id',
]);

const isPlaceholder = (value) =>
  !value || PLACEHOLDER_VALUES.has(String(value).trim());

export const isDevMode = () => {
  if (import.meta.env.VITE_USE_FIREBASE === 'true') return false;
  if (import.meta.env.VITE_USE_FIREBASE === 'false') return true;

  if (!import.meta.env.DEV) return false;

  return (
    isPlaceholder(import.meta.env.VITE_FIREBASE_API_KEY) ||
    isPlaceholder(import.meta.env.VITE_FIREBASE_PROJECT_ID)
  );
};
