import { PaginationQuerySchema } from '@sandravela/contracts';
import { createZodDto } from 'nestjs-zod';

export class PaginationQueryDto extends createZodDto(PaginationQuerySchema) {}
