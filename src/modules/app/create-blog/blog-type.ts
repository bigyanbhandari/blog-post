import type z from 'zod';
import type { blogSchema } from './blog-schema';

export type BlogSchemaType = z.infer<typeof blogSchema>;
