export const formatDate = (date) => {
  if (!date) return '—';
  const value = date?.toDate ? date.toDate() : new Date(date);
  return value.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const formatPercent = (value, total = 100) => {
  if (!total) return '0%';
  return `${Math.round((value / total) * 100)}%`;
};

export const formatStatusLabel = (status) =>
  status
    ?.split('_')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ') ?? '';
