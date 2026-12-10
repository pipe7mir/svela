import {
  CreatePromotionSchema,
  TrackPromotionSchema,
  UpdatePromotionSchema,
} from '@sandravela/contracts';
import { createZodDto } from 'nestjs-zod';

export class CreatePromotionDto extends createZodDto(CreatePromotionSchema) {}
export class UpdatePromotionDto extends createZodDto(UpdatePromotionSchema) {}
export class TrackPromotionDto extends createZodDto(TrackPromotionSchema) {}
