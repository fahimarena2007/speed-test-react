import React from 'react';
import { Route, Navigate } from 'react-router-dom';
import Login from '../components/auth/Login';
import Signup from '../components/auth/Signup';
import ForgotPassword from '../components/auth/ForgotPassword';
import ResetPassword from '../components/auth/ResetPassword';
import { ROUTES } from './constants';

interface AuthRouteProps {
  children: React.ReactNode;
  isAuthenticated: boolean;
}

const AuthRoute: React.FC<AuthRouteProps> = ({ children, isAuthenticated }) => {
  return !isAuthenticated ? <>{children}</> : <Navigate to={ROUTES.DASHBOARD} replace />;
};

interface AuthRoutesProps {
  isAuthenticated: boolean;
  onLogin: () => void;
}

export const createAuthRoutes = (isAuthenticated: boolean, onLogin: () => void) => [
  <Route 
    key="login"
    path={ROUTES.LOGIN} 
    element={
      <AuthRoute isAuthenticated={isAuthenticated}>
        <Login onLogin={onLogin} />
      </AuthRoute>
    } 
  />,
  <Route 
    key="signup"
    path={ROUTES.SIGNUP} 
    element={
      <AuthRoute isAuthenticated={isAuthenticated}>
        <Signup />
      </AuthRoute>
    } 
  />,
  <Route 
    key="forgot-password"
    path={ROUTES.FORGOT_PASSWORD} 
    element={
      <AuthRoute isAuthenticated={isAuthenticated}>
        <ForgotPassword />
      </AuthRoute>
    } 
  />,
  <Route 
    key="reset-password"
    path={ROUTES.RESET_PASSWORD} 
    element={
      <AuthRoute isAuthenticated={isAuthenticated}>
        <ResetPassword />
      </AuthRoute>
    } 
  />
];