import { z } from 'zod';

import { ImageSchema, MoneySchema, SeoSchema, SlugSchema } from '../common';

export const ServiceModalitySchema = z.enum(['online', 'in_person', 'hybrid']);

export const ServiceSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(1).max(120),
  slug: SlugSchema,
  summary: z.string().min(1).max(300),
  description: z.string().min(1),
  durationMinutes: z.number().int().positive(),
  price: MoneySchema,
  modality: ServiceModalitySchema,
  image: ImageSchema.optional(),
  seo: SeoSchema,
  isActive: z.boolean().default(true),
  order: z.number().int().nonnegative().default(0),
});

export const CreateServiceSchema = ServiceSchema.omit({ id: true });
export const UpdateServiceSchema = CreateServiceSchema.partial();

export type ServiceModality = z.infer<typeof ServiceModalitySchema>;
export type Service = z.infer<typeof ServiceSchema>;
export type CreateService = z.infer<typeof CreateServiceSchema>;
export type UpdateService = z.infer<typeof UpdateServiceSchema>;
