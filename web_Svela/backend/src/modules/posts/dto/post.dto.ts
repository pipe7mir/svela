import { CreatePostSchema, UpdatePostSchema } from '@sandravela/contracts';
import { createZodDto } from 'nestjs-zod';

export class CreatePostDto extends createZodDto(CreatePostSchema) {}
export class UpdatePostDto extends createZodDto(UpdatePostSchema) {}
