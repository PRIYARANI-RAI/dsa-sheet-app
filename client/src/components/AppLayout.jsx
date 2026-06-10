import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AppLayout() {
  const { logout } = useAuth();

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-left">
          <NavLink to="/" className="logo nav-brand">
            {/* <span className="logo-icon">{'</>'}</span> */}
            <h1>Dashboard</h1>
          </NavLink>
        </div>
        <nav className="header-nav">
          <NavLink to="/profile" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Profile
          </NavLink>
          <NavLink to="/topics" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Topics
          </NavLink>
          <NavLink to="/progress" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Progress
          </NavLink>
          <button className="btn-outline nav-logout" onClick={logout}>
            Logout
          </button>
        </nav>
      </header>

      <main className="page-content">
        <Outlet />
      </main>

      <footer className="app-footer">
        <p>&copy; 2024 Dashboard. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
