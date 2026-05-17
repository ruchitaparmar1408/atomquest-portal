export const ROLES = {
  EMPLOYEE: 'employee',
  MANAGER: 'manager',
  ADMIN: 'admin',
};

export const GOAL_STATUS = {
  NOT_STARTED: 'not_started',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  OVERDUE: 'overdue',
};

export const GOAL_PRIORITY = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
};

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  EMPLOYEE: '/employee',
  MANAGER: '/manager',
  ADMIN: '/admin',
};

export const ROLE_ROUTE_MAP = {
  [ROLES.EMPLOYEE]: ROUTES.EMPLOYEE,
  [ROLES.MANAGER]: ROUTES.MANAGER,
  [ROLES.ADMIN]: ROUTES.ADMIN,
};
