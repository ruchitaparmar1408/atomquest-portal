import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { LoginForm, DevModeBanner } from '../../components';
import { login, isDevMode, DEMO_ACCOUNTS } from '../../firebase';
import { useAuth } from '../../hooks';
import { ROUTES, getDashboardRoute } from '../../utils';

export default function Login() {
  const { user, userProfile, loading } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const devMode = isDevMode();

  if (loading) return null;

  if (user) {
    return <Navigate to={getDashboardRoute(userProfile?.role)} replace />;
  }

  const handleLogin = async (email, password) => {
    setSubmitting(true);
    try {
      await login(email, password);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <DevModeBanner />
      <div className="auth-card">
        <h1 className="auth-card__title">AtomQuest</h1>
        <p className="auth-card__subtitle">Goal Setting & Tracking Portal</p>

        {devMode && (
          <div className="demo-accounts">
            <p className="demo-accounts__title">Demo accounts (any password, 6+ chars)</p>
            <ul className="demo-accounts__list">
              {DEMO_ACCOUNTS.map(({ email, label }) => (
                <li key={email}>
                  <strong>{label}:</strong> {email}
                </li>
              ))}
            </ul>
          </div>
        )}

        <LoginForm onSubmit={handleLogin} loading={submitting} />
      </div>
    </div>
  );
}
