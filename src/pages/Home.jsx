import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks';
import { LoadingSpinner } from '../components';
import { ROUTES, getDashboardRoute } from '../utils';

export default function Home() {
  const { user, userProfile, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!user) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  return <Navigate to={getDashboardRoute(userProfile?.role)} replace />;
}
