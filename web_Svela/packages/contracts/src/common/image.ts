import { z } from 'zod';

export const MAX_ALT_LENGTH = 200;

export const ImageSchema = z.object({
  url: z.string().url(),
  alt: z.string().min(1).max(MAX_ALT_LENGTH),
  width: z.number().int().positive().optional(),
  height: z.number().int().positive().optional(),
});

export type Image = z.infer<typeof ImageSchema>;
