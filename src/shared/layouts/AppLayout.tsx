import { Navigate, Outlet } from 'react-router-dom';
import { AUTH_ROUTES } from '../constants/path';
import { Button } from '@mui/material';

const AppLayout: React.FC = () => {
  const token = localStorage.getItem('token');

  if (!token) {
    return <Navigate to={`/${AUTH_ROUTES.LOGIN}`} replace />;
  }

  function logout() {
    localStorage.clear();
    window.location.reload();
  }
  return (
    <div className='px-10'>
      <div className='flex justify-end w-full'>
        <Button variant='contained' color='error' onClick={() => logout()}>
          Logout
        </Button>
      </div>

      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;
