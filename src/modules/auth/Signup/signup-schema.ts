import z from 'zod';
const PASSWORD = /^(?=.*[a-z])(?=.*[A-Z]).{8,}$/;

export const signupSchema = z
  .object({
    firstName: z
      .string({ error: 'First name is required' })
      .min(1, 'First name is required'),
    lastName: z
      .string({ error: 'Last name is required' })
      .min(1, 'Last name is required'),
    email: z
      .string({ error: 'Email is required' })
      .trim()
      .min(1, 'Email is required')
      .email({ message: 'Invalid email format' }),

    password: z
      .string({ error: 'Password is required' })
      .min(1, 'Password is required.')
      .refine((val) => PASSWORD.test(val), {
        message: 'Password must be 8+ characters with upper and lower letters',
      }),
    confirmPassword: z
      .string({ error: 'Confirm password is required' })
      .min(1, 'Confirm password is required'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match',
  });
