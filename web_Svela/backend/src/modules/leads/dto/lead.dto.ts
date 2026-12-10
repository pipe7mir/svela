import { CreateLeadSchema, LeadStatusSchema, UpdateLeadSchema } from '@sandravela/contracts';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

const LeadFilterQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  status: LeadStatusSchema.optional(),
});

export class CreateLeadDto extends createZodDto(CreateLeadSchema) {}
export class UpdateLeadDto extends createZodDto(UpdateLeadSchema) {}
export class LeadFilterQueryDto extends createZodDto(LeadFilterQuerySchema) {}
