import { z } from 'zod';

export const FaqSchema = z.object({
  id: z.string().uuid(),
  question: z.string().min(5).max(240),
  answer: z.string().min(5).max(2000),
  category: z.string().min(1).max(80).optional(),
  order: z.number().int().nonnegative().default(0),
  isPublished: z.boolean().default(true),
});

export const CreateFaqSchema = FaqSchema.omit({ id: true });
export const UpdateFaqSchema = CreateFaqSchema.partial();

export type Faq = z.infer<typeof FaqSchema>;
export type CreateFaq = z.infer<typeof CreateFaqSchema>;
export type UpdateFaq = z.infer<typeof UpdateFaqSchema>;
