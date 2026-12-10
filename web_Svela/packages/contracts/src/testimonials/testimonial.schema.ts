import { z } from 'zod';

export const MIN_RATING = 1;
export const MAX_RATING = 5;

export const TestimonialSchema = z.object({
  id: z.string().uuid(),
  authorName: z.string().min(1).max(100),
  authorRole: z.string().max(100).optional(),
  content: z.string().min(10).max(1000),
  rating: z.number().int().min(MIN_RATING).max(MAX_RATING),
  serviceId: z.string().uuid().optional(),
  consentGiven: z.literal(true),
  isPublished: z.boolean().default(false),
  createdAt: z.coerce.date(),
});

export const CreateTestimonialSchema = TestimonialSchema.omit({
  id: true,
  createdAt: true,
});
export const UpdateTestimonialSchema = CreateTestimonialSchema.partial();

export type Testimonial = z.infer<typeof TestimonialSchema>;
export type CreateTestimonial = z.infer<typeof CreateTestimonialSchema>;
export type UpdateTestimonial = z.infer<typeof UpdateTestimonialSchema>;
