import { z } from 'zod';

import { ImageSchema } from './image';

export const MAX_SEO_TITLE_LENGTH = 70;
export const MAX_SEO_DESCRIPTION_LENGTH = 160;

export const SeoSchema = z.object({
  title: z.string().min(1).max(MAX_SEO_TITLE_LENGTH),
  description: z.string().min(1).max(MAX_SEO_DESCRIPTION_LENGTH),
  ogImage: ImageSchema.optional(),
  noIndex: z.boolean().default(false),
});

export type Seo = z.infer<typeof SeoSchema>;
