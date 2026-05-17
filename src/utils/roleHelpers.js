import { ROLES, ROLE_ROUTE_MAP } from './constants';

export const getDashboardRoute = (role) =>
  ROLE_ROUTE_MAP[role] ?? ROLE_ROUTE_MAP[ROLES.EMPLOYEE];

export const canManageTeam = (role) =>
  role === ROLES.MANAGER || role === ROLES.ADMIN;

export const canAccessAdmin = (role) => role === ROLES.ADMIN;

export const hasRole = (userRole, allowedRoles) =>
  allowedRoles.includes(userRole);
