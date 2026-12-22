import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles: UserRole[];
  redirectPath?: string;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  allowedRoles,
  redirectPath
}) => {
  const { user, role, isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated || !user) {
    if (allowedRoles.includes('artisan')) {
      return <Navigate to="/seller/login" state={{ from: location }} replace />;
    }
    if (allowedRoles.includes('admin')) {
      return <Navigate to="/admin/login" state={{ from: location }} replace />;
    }
    return <Navigate to="/buyer/login" state={{ from: location }} replace />;
  }

  if (role && !allowedRoles.includes(role)) {
    // If an artisan tries to access admin or vice versa, redirect appropriately
    if (role === 'artisan') {
      return <Navigate to="/seller/dashboard" replace />;
    }
    if (role === 'admin') {
      return <Navigate to="/admin/dashboard" replace />;
    }
    return <Navigate to={redirectPath || '/'} replace />;
  }

  return <>{children}</>;
};