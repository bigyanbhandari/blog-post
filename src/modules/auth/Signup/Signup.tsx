import { Button, Tooltip } from '@mui/material';
import AppInput from '../../../shared/components/Input/AppInput';
import { useSignup } from './use-signup';

export default function Signup() {
  const { formHooks, formSubmit } = useSignup();
  const { control } = formHooks;
  return (
    <div className='grid place-content-center py-20 h-full'>
      <div className='shadow-sm rounded-lg grid grid-cols-2'>
        <form
          onSubmit={formSubmit}
          className='flex flex-col justify-center p-6 gap-4 '
        >
          <div className='text-center'>
            <p className='text-2xl font-semibold'>Sign Up</p>
            <p className='text-lg'>Welcome user, please create your account</p>
          </div>
          <div className='flex flex-col gap-4'>
            <AppInput name='firstName' label={'First Name'} control={control} />
            <AppInput name='lastName' label={'Last Name'} control={control} />
            <Tooltip title={'email:user@yopmail.com'} placement='top-end'>
              <AppInput name='email' label={'Email'} control={control} />
            </Tooltip>
            <AppInput
              name='password'
              label={'Password'}
              type='password'
              control={control}
            />
            <AppInput
              name='confirmPassword'
              label={'Confirm Password'}
              type='password'
              control={control}
            />
            <Button variant='contained' type='submit'>
              Sign In
            </Button>
            <Button>Register</Button>
          </div>
        </form>
        <div>
          <img
            src='/login-page.png'
            height={500}
            width={500}
            className='h-full object-cover'
          />
        </div>
      </div>
    </div>
  );
}
