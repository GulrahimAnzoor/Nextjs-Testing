import { z } from 'zod';

export const bookCreateSchema = z.object({
  title: z.string().min(1),
  author: z.string().min(1),
  description: z.string().optional(),
  coverUrl: z.string().url().optional(),
  bookUrl: z.string().url().optional(),
  language: z.string().optional(),
  publishedAt: z.string().datetime().optional(),
  categoryId: z.number().int().positive().optional()
});

export const bookUpdateSchema = bookCreateSchema.partial();
