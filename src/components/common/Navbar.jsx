import { useAuth } from '../../hooks/useAuth';
import Button from './Button';
import { logout } from '../../firebase';

export default function Navbar({ title }) {
  const { user, userProfile } = useAuth();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <header className="dashboard__header">
      <h1>{title}</h1>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <span style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
          {userProfile?.displayName || user?.email}
        </span>
        <Button variant="secondary" onClick={handleLogout}>
          Sign out
        </Button>
      </div>
    </header>
  );
}
