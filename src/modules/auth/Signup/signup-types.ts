import z from 'zod';
import type { signupSchema } from './signup-schema';

export type SignupSchemaType = z.infer<typeof signupSchema>;
