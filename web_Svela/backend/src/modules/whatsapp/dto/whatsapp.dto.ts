import {
  CreateWhatsAppQuickReplySchema,
  SendWhatsAppMessageSchema,
  UpdateWhatsAppHandoffSchema,
  UpdateWhatsAppQuickReplySchema,
} from '@sandravela/contracts';
import { createZodDto } from 'nestjs-zod';

export class CreateWhatsAppQuickReplyDto extends createZodDto(CreateWhatsAppQuickReplySchema) {}
export class UpdateWhatsAppQuickReplyDto extends createZodDto(UpdateWhatsAppQuickReplySchema) {}
export class SendWhatsAppMessageDto extends createZodDto(SendWhatsAppMessageSchema) {}
export class UpdateWhatsAppHandoffDto extends createZodDto(UpdateWhatsAppHandoffSchema) {}
