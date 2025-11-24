import type z from 'zod';
import type { loginSchema } from './login-schema';

export type LoginSchemaType = z.infer<typeof loginSchema>;
