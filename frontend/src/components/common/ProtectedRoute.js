import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export const ProtectedRoute = ({ children, roles }) => {
  const { user, loading, isAuthenticated } = useAuth();
  const location = useLocation();

  if (loading) return (
    <div className="page-loader">
      <div className="spinner" />
      <span>Loading...</span>
    </div>
  );

  if (!isAuthenticated()) return <Navigate to="/login" state={{ from: location }} replace />;

  if (roles && !roles.some(r => user?.roles?.includes(r))) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

export const PublicOnlyRoute = ({ children }) => {
  const { user, isAdmin } = useAuth();
  if (user) return <Navigate to={isAdmin() ? '/admin/dashboard' : '/candidate/dashboard'} replace />;
  return children;
};
