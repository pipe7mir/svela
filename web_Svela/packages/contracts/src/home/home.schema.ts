import { z } from 'zod';

import { ImageSchema } from '../common';

export const HomeContentSchema = z.object({
  heroTitle: z.string().min(1).max(160),
  heroSubtitle: z.string().min(1).max(400),
  heroCtaLabel: z.string().min(1).max(60),
  heroImage: ImageSchema.optional(),
  bioTitle: z.string().min(1).max(120),
  bioContent: z.string().min(1).max(3000),
});

export const UpdateHomeContentSchema = HomeContentSchema.partial();

export type HomeContent = z.infer<typeof HomeContentSchema>;
export type UpdateHomeContent = z.infer<typeof UpdateHomeContentSchema>;
