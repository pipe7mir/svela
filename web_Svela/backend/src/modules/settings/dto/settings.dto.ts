import { UpdateSettingsSchema } from '@sandravela/contracts';
import { createZodDto } from 'nestjs-zod';

export class UpdateSettingsDto extends createZodDto(UpdateSettingsSchema) {}
