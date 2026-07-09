import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuth();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          Student Forms Portal
        </Link>
        
        <div className="navbar-menu-wrapper">
          <ul className="navbar-menu">
            {isAuthenticated ? (
              <>
                <li className="navbar-item">
                  <Link to="/" className={`navbar-link ${isActive('/')}`}>
                    Home
                  </Link>
                </li>
                <li className="navbar-item">
                  <Link to="/registration" className={`navbar-link ${isActive('/registration')}`}>
                    Registration
                  </Link>
                </li>
                <li className="navbar-item">
                  <Link to="/feedback" className={`navbar-link ${isActive('/feedback')}`}>
                    Feedback
                  </Link>
                </li>
                <li className="navbar-item">
                  <Link to="/deregistration" className={`navbar-link ${isActive('/deregistration')}`}>
                    Deregistration
                  </Link>
                </li>
                <li className="navbar-item">
                  <Link to="/students" className={`navbar-link ${isActive('/students')}`}>
                    Students
                  </Link>
                </li>
                <li className="navbar-item">
                  <button onClick={handleLogout} className="navbar-link btn-link">
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="navbar-item">
                  <Link to="/login" className={`navbar-link ${isActive('/login')}`}>
                    Login
                  </Link>
                </li>
                <li className="navbar-item">
                  <Link to="/signup" className={`navbar-link ${isActive('/signup')}`}>
                    Signup
                  </Link>
                </li>
              </>
            )}
          </ul>

          {isAuthenticated && user && (
            <div className="navbar-user-profile font-sans">
              <span className="user-icon">👤</span>
              <span className="user-name"><strong>{user.userName}</strong> | <small>{user.role}</small></span>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
