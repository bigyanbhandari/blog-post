import { Navigate, type RouteObject } from 'react-router-dom';
import { AUTH_ROUTES } from '../constants/path';
import { lazy } from 'react';

const AuthLayout = lazy(() => import('../layouts/AuthLayout'));
const Login = lazy(() => import('../../modules/auth/Login/Login'));
const Signup = lazy(() => import('../../modules/auth/Signup/Signup'));

const AuthRoutes: RouteObject = {
  children: [
    {
      element: <AuthLayout />,
      children: [
        { path: AUTH_ROUTES.LOGIN, element: <Login /> },
        {
          index: true,
          element: <Navigate to={`/${AUTH_ROUTES.LOGIN}`} replace />,
        },
        { path: AUTH_ROUTES.SIGNUP, element: <Signup /> },
      ],
    },
  ],
};

export default AuthRoutes;
