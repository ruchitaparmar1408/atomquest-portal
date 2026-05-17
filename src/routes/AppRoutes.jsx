import { Routes, Route } from 'react-router-dom';
import { ProtectedRoute } from '../components';
import {
  Home,
  Login,
  EmployeeDashboard,
  ManagerDashboard,
  AdminDashboard,
} from '../pages';
import { ROUTES, ROLES } from '../utils';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path={ROUTES.HOME} element={<Home />} />
      <Route path={ROUTES.LOGIN} element={<Login />} />

      <Route
        path={ROUTES.EMPLOYEE}
        element={
          <ProtectedRoute allowedRoles={[ROLES.EMPLOYEE]}>
            <EmployeeDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path={ROUTES.MANAGER}
        element={
          <ProtectedRoute allowedRoles={[ROLES.MANAGER]}>
            <ManagerDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path={ROUTES.ADMIN}
        element={
          <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
