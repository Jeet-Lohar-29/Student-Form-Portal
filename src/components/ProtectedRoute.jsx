import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, guestOnly = false }) => {
  const { isAuthenticated } = useAuth();

  if (guestOnly && isAuthenticated) {
    // Redirect logged-in users away from login/signup to the home dashboard
    return <Navigate to="/" replace />;
  }

  if (!guestOnly && !isAuthenticated) {
    // Redirect unlogged-in users to the login screen
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
