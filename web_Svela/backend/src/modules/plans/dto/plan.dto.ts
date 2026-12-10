import { CreatePlanSchema, UpdatePlanSchema } from '@sandravela/contracts';
import { createZodDto } from 'nestjs-zod';

export class CreatePlanDto extends createZodDto(CreatePlanSchema) {}
export class UpdatePlanDto extends createZodDto(UpdatePlanSchema) {}
