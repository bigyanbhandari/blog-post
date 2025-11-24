import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { signupSchema } from './signup-schema';
import type { SignupSchemaType } from './signup-types';
import { AUTH_ROUTES } from '../../../shared/constants/path';

export const useSignup = () => {
  const navigate = useNavigate();
  const formHooks = useForm<SignupSchemaType>({
    resolver: zodResolver(signupSchema),
    mode: 'onChange',
  });

  const { handleSubmit } = formHooks;
  function onsubmitHandler(data: SignupSchemaType) {
    localStorage.setItem('email', data?.email);
    localStorage.setItem('password', data?.password);

    navigate(`/${AUTH_ROUTES.LOGIN}`);
  }
  return {
    formHooks,
    formSubmit: handleSubmit(onsubmitHandler),
    navigate,
  };
};
