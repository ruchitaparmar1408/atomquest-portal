import { NavLink } from 'react-router-dom';

export default function Sidebar({ brand = 'AtomQuest', links = [] }) {
  return (
    <aside className="dashboard__sidebar">
      <p className="brand">{brand}</p>
      <nav>
        <ul className="nav-list">
          {links.map(({ to, label }) => (
            <li key={to} className="nav-list__item">
              <NavLink
                to={to}
                className={({ isActive }) => (isActive ? 'active' : '')}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
