import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

import JWTService from '../services/jwt';

function LoginGuard() {

  const isLoggedIn = JWTService.isAuthenticated();

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

export default LoginGuard;
