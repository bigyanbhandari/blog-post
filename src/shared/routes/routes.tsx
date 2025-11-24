import type { RouteObject } from 'react-router-dom';
import AuthRoutes from './AuthRoutes';
import AppRoutes from './AppRoutes';

export const routes: RouteObject[] = [
  AuthRoutes,
  AppRoutes,
  { path: '*', element: <>not found</> },
];
