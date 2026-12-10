import { CreateServiceSchema, UpdateServiceSchema } from '@sandravela/contracts';
import { createZodDto } from 'nestjs-zod';

export class CreateServiceDto extends createZodDto(CreateServiceSchema) {}
export class UpdateServiceDto extends createZodDto(UpdateServiceSchema) {}
