import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { loginSchema } from './login-schema';
import { useNavigate } from 'react-router-dom';
import type { LoginSchemaType } from './type';
import { generateFakeJWT } from '../../../shared/utils/helper';
import { APP_ROUTES } from '../../../shared/constants/path';
import toast from 'react-hot-toast';

export const useLogin = () => {
  const navigate = useNavigate();
  const formHooks = useForm<LoginSchemaType>({
    resolver: zodResolver(loginSchema),
    mode: 'onChange',
  });

  const { handleSubmit } = formHooks;
  function onsubmitHandler(data: LoginSchemaType) {
    console.log(data);
    const email = localStorage.getItem('email');
    const password = localStorage.getItem('password');
    if (data?.email === email && data?.password === password) {
      const token = generateFakeJWT(data?.email);
      localStorage.setItem('token', token);
      toast.success('loggedin successfully.');
      navigate(`/${APP_ROUTES.BLOG}`);
    } else {
      toast.error('Invalid username or password.');
    }
  }
  return {
    formHooks,
    formSubmit: handleSubmit(onsubmitHandler),
    navigate,
  };
};
