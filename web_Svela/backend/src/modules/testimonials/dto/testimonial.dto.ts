import { CreateTestimonialSchema, UpdateTestimonialSchema } from '@sandravela/contracts';
import { createZodDto } from 'nestjs-zod';

export class CreateTestimonialDto extends createZodDto(CreateTestimonialSchema) {}
export class UpdateTestimonialDto extends createZodDto(UpdateTestimonialSchema) {}
