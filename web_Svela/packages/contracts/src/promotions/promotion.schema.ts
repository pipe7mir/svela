import { z } from 'zod';

import { ImageSchema } from '../common';

export const PromotionTypeSchema = z.enum(['percentage', 'fixed', 'bundle', 'free_assessment']);
export const PromotionPlacementSchema = z.enum(['topbar', 'hero', 'plans', 'popup']);
export const PromotionCtaTargetSchema = z.enum(['whatsapp', 'booking', 'url']);
export const PromotionStatusSchema = z.enum([
  'draft',
  'scheduled',
  'active',
  'paused',
  'expired',
]);

const PromotionBaseSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(1).max(120),
  description: z.string().min(1).max(500),
  type: PromotionTypeSchema,
  value: z.number().nonnegative(),
  serviceIds: z.array(z.string().uuid()).default([]),
  startsAt: z.coerce.date(),
  endsAt: z.coerce.date(),
  maxUses: z.number().int().positive().optional(),
  code: z.string().min(2).max(40).optional(),
  placements: z.array(PromotionPlacementSchema).min(1),
  image: ImageSchema.optional(),
  ctaLabel: z.string().min(1).max(60),
  ctaTarget: PromotionCtaTargetSchema,
  status: PromotionStatusSchema.default('draft'),
});

const hasValidDateRange = (data: {
  startsAt?: Date | undefined;
  endsAt?: Date | undefined;
}): boolean =>
  data.startsAt === undefined || data.endsAt === undefined || data.endsAt > data.startsAt;

const DATE_RANGE_MSG = { message: 'endsAt must be after startsAt', path: ['endsAt'] };

export const PromotionSchema = PromotionBaseSchema.refine(hasValidDateRange, DATE_RANGE_MSG);
export const CreatePromotionSchema = PromotionBaseSchema.omit({ id: true }).refine(
  hasValidDateRange,
  DATE_RANGE_MSG,
);
export const UpdatePromotionSchema = PromotionBaseSchema.omit({ id: true })
  .partial()
  .refine(hasValidDateRange, DATE_RANGE_MSG);

export const TrackPromotionSchema = z.object({
  event: z.enum(['view', 'click']),
  code: z.string().min(2).max(40).optional(),
  source: z.string().max(80).optional(),
});

export type PromotionType = z.infer<typeof PromotionTypeSchema>;
export type PromotionPlacement = z.infer<typeof PromotionPlacementSchema>;
export type PromotionCtaTarget = z.infer<typeof PromotionCtaTargetSchema>;
export type PromotionStatus = z.infer<typeof PromotionStatusSchema>;
export type Promotion = z.infer<typeof PromotionSchema>;
export type CreatePromotion = z.infer<typeof CreatePromotionSchema>;
export type UpdatePromotion = z.infer<typeof UpdatePromotionSchema>;
export type TrackPromotion = z.infer<typeof TrackPromotionSchema>;
