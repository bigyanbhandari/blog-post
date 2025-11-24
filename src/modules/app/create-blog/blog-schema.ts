import z from 'zod';
const imageRegex =
  /^(data:image\/[a-zA-Z]+;base64,[^\s]+|https?:\/\/(?:localhost(?::\d+)?|[^\s\/]+(?:\.[^\s\/]+)+)[^\s]*)$/i;

const cleanHTML = (value: string) => {
  const text = value
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/g, '')
    .trim();
  return text;
};
export const blogSchema = z.object({
  title: z.string({ error: 'Title is required' }).min(1, 'Title is required'),
  category: z
    .string({ error: 'Cateory is required' })
    .min(1, 'Cateory is required'),
  coverImage: z
    .string({ error: 'Cover image is required' })
    .min(1, 'Cover image is required')
    .regex(imageRegex, 'Invalid image URL or Base64 image'),
  description: z
    .string({ error: 'Description is required.' })
    .refine((val) => cleanHTML(val).length >= 5, {
      message: 'Description must be at least 5 characters',
    }),
});
