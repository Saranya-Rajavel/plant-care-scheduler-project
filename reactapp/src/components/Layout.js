import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return children;

  return (
    <div>
      <nav className="navbar">
        <div className="container">
          <div className="navbar-content">
            <Link to="/dashboard" className="navbar-brand">
              🌱 Plant Care Scheduler
            </Link>
            <div className="navbar-nav">
              <Link to="/dashboard" className="nav-link">Dashboard</Link>
              {user.role === 'PLANT_OWNER' && (
                <>
                  <Link to="/plants" className="nav-link">My Plants</Link>
                  <Link to="/tasks" className="nav-link">Care Tasks</Link>
                </>
              )}
              {user.isPremium && user.role === 'PLANT_OWNER' && (
                <Link to="/consultations" className="nav-link">Consultations</Link>
              )}
              {user.role === 'SPECIALIST' && (
                <Link to="/specialist" className="nav-link">Specialist Console</Link>
              )}
              {user.role === 'ADMIN' && (
                <Link to="/admin" className="nav-link">Admin Dashboard</Link>
              )}
              <div className="nav-link">
                Welcome, {user.firstName}!
                {user.isPremium && <span style={{marginLeft: '8px', background: 'gold', color: 'black', padding: '2px 6px', borderRadius: '4px', fontSize: '10px'}}>PREMIUM</span>}
              </div>
              <button onClick={handleLogout} className="btn btn-secondary" style={{padding: '6px 12px', fontSize: '12px'}}>
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>
      <main>
        {children}
      </main>
    </div>
  );
};

export default Layout;