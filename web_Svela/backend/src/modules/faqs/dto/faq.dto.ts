import { CreateFaqSchema, UpdateFaqSchema } from '@sandravela/contracts';
import { createZodDto } from 'nestjs-zod';

export class CreateFaqDto extends createZodDto(CreateFaqSchema) {}
export class UpdateFaqDto extends createZodDto(UpdateFaqSchema) {}
