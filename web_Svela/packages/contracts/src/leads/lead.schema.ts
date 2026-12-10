import { z } from 'zod';

export const LeadStatusSchema = z.enum(['new', 'contacted', 'archived']);

export const LeadSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(2).max(120),
  contact: z.string().min(5).max(160),
  message: z.string().min(5).max(2000),
  serviceId: z.string().uuid().optional(),
  source: z.string().max(80).optional(),
  status: LeadStatusSchema.default('new'),
  dataConsent: z.literal(true),
  consentAt: z.coerce.date(),
  createdAt: z.coerce.date(),
});

export const CreateLeadSchema = LeadSchema.omit({
  id: true,
  status: true,
  consentAt: true,
  createdAt: true,
});
export const UpdateLeadSchema = z.object({
  status: LeadStatusSchema,
});

export type LeadStatus = z.infer<typeof LeadStatusSchema>;
export type Lead = z.infer<typeof LeadSchema>;
export type CreateLead = z.infer<typeof CreateLeadSchema>;
export type UpdateLead = z.infer<typeof UpdateLeadSchema>;
