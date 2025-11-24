import { Button, Tooltip } from '@mui/material';
import AppInput from '../../../shared/components/Input/AppInput';
import { useLogin } from './use-login';
import { AUTH_ROUTES } from '../../../shared/constants/path';

export default function Login() {
  const { formHooks, formSubmit, navigate } = useLogin();
  const { control } = formHooks;
  return (
    <div className='grid place-content-center py-20 h-full'>
      <div className='shadow-sm rounded-lg grid grid-cols-2'>
        <div>
          <img
            src='/login-page.png'
            height={500}
            width={500}
            className='h-[500px] object-cover'
          />
        </div>
        <form
          onSubmit={formSubmit}
          className='flex flex-col justify-center p-6 gap-4 '
        >
          <div className='text-center'>
            <p className='text-2xl font-semibold'>Sign In</p>
            <p className='text-lg'>Welcome user, please sign in to continue</p>
          </div>
          <div className='flex flex-col gap-4'>
            <Tooltip title={'email:user@yopmail.com'} placement='top-end'>
              <AppInput name='email' label={'Email'} control={control} />
            </Tooltip>
            <AppInput
              name='password'
              label={'Password'}
              type='password'
              control={control}
            />
            <Button variant='contained' type='submit'>
              Sign In
            </Button>
            <Button onClick={() => navigate(`/${AUTH_ROUTES.SIGNUP}`)}>
              Register
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
