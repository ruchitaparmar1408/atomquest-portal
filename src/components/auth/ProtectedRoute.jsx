import { Navigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { LoadingSpinner } from '../common';
import { ROUTES, hasRole } from '../../utils';

export default function ProtectedRoute({ children, allowedRoles = [] }) {
  const { user, userProfile, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!user) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  if (allowedRoles.length && !hasRole(userProfile?.role, allowedRoles)) {
    return <Navigate to={ROUTES.HOME} replace />;
  }

  return children;
}
