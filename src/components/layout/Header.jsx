// src/components/layout/Header.jsx
import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { authUtils } from '../../utils/auth';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isAuthenticated = authUtils.isAuthenticated();
  const currentUser = authUtils.getCurrentUser();

  const handleLogout = () => {
    authUtils.logout();
    navigate('/');
  };

  // Don't show header on auth pages
  if (location.pathname === '/login' || location.pathname === '/signup') {
    return null;
  }

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            TicketFlow
          </Link>
          
          <nav className="nav">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard">Dashboard</Link>
                <Link to="/tickets">Tickets</Link>
                <span className="user-info">
                  {currentUser?.email}
                </span>
                <button 
                  onClick={handleLogout}
                  className="btn btn-ghost"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login">Login</Link>
                <Link to="/signup" className="btn btn-primary">
                  Get Started
                </Link>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;