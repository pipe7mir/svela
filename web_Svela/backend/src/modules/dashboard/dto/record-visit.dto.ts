import { RecordVisitSchema } from '@sandravela/contracts';
import { createZodDto } from 'nestjs-zod';

export class RecordVisitDto extends createZodDto(RecordVisitSchema) {}
