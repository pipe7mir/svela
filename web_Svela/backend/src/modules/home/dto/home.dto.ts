import { UpdateHomeContentSchema } from '@sandravela/contracts';
import { createZodDto } from 'nestjs-zod';

export class UpdateHomeContentDto extends createZodDto(UpdateHomeContentSchema) {}
