import { Navigate, Outlet } from 'react-router-dom';
import { APP_ROUTES } from '../constants/path';

const AuthLayout: React.FC = () => {
  const token = localStorage.getItem('token');

  if (token) {
    return <Navigate to={`/${APP_ROUTES.BLOG}`} replace />;
  }

  return (
    <div className='max-w-5xl mx-auto'>
      <Outlet />
    </div>
  );
};

export default AuthLayout;
