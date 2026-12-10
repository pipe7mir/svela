import { z } from 'zod';

import { SeoSchema } from '../common';

export const SocialLinksSchema = z.object({
  instagram: z.string().url().optional(),
  linkedin: z.string().url().optional(),
  facebook: z.string().url().optional(),
  youtube: z.string().url().optional(),
});

export const SettingsSchema = z.object({
  whatsapp: z.string().min(7).max(20),
  city: z.string().min(1).max(100),
  modality: z.string().min(1).max(120),
  schedule: z.string().min(1).max(200),
  socials: SocialLinksSchema,
  curtainEnabled: z.boolean().default(false),
  seo: SeoSchema,
});

export const UpdateSettingsSchema = SettingsSchema.partial();

export type SocialLinks = z.infer<typeof SocialLinksSchema>;
export type Settings = z.infer<typeof SettingsSchema>;
export type UpdateSettings = z.infer<typeof UpdateSettingsSchema>;
