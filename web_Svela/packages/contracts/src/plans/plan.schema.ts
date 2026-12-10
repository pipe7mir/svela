import { z } from 'zod';

import { MoneySchema, SlugSchema } from '../common';

export const PlanSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1).max(120),
  slug: SlugSchema,
  description: z.string().min(1).max(500),
  sessionsCount: z.number().int().positive(),
  price: MoneySchema,
  features: z.array(z.string().min(1)).min(1),
  serviceIds: z.array(z.string().uuid()).default([]),
  isFeatured: z.boolean().default(false),
  isActive: z.boolean().default(true),
  order: z.number().int().nonnegative().default(0),
});

export const CreatePlanSchema = PlanSchema.omit({ id: true });
export const UpdatePlanSchema = CreatePlanSchema.partial();

export type Plan = z.infer<typeof PlanSchema>;
export type CreatePlan = z.infer<typeof CreatePlanSchema>;
export type UpdatePlan = z.infer<typeof UpdatePlanSchema>;
