import { z } from 'zod';

export const WhatsAppQuickReplyCategorySchema = z.enum([
  'greeting',
  'pricing',
  'booking',
  'payment',
  'faq',
  'general',
]);

export const WhatsAppConversationStatusSchema = z.enum(['bot', 'human', 'closed']);
export const WhatsAppMessageDirectionSchema = z.enum(['inbound', 'outbound']);
export const WhatsAppMessageSenderSchema = z.enum(['user', 'ai_bot', 'admin']);

export const WhatsAppQuickReplySchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(2).max(80),
  shortcut: z.string().regex(/^\/[a-z0-9_-]{2,30}$/),
  category: WhatsAppQuickReplyCategorySchema,
  content: z.string().min(4).max(1000),
  isActive: z.boolean(),
  order: z.number().int().min(0),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export const CreateWhatsAppQuickReplySchema = z.object({
  title: z.string().min(2).max(80),
  shortcut: z.string().regex(/^\/[a-z0-9_-]{2,30}$/),
  category: WhatsAppQuickReplyCategorySchema.default('general'),
  content: z.string().min(4).max(1000),
  isActive: z.boolean().default(true),
  order: z.number().int().min(0).default(0),
});

export const UpdateWhatsAppQuickReplySchema = CreateWhatsAppQuickReplySchema.partial();

export const SendWhatsAppMessageSchema = z
  .object({
    phoneNumber: z.string().regex(/^\+?[1-9]\d{7,14}$/, 'Número E.164 inválido'),
    quickReplyId: z.string().uuid().optional(),
    text: z.string().min(1).max(1000).optional(),
    variables: z.record(z.string().max(120)).optional(),
  })
  .refine((data) => Boolean(data.quickReplyId ?? data.text), {
    message: 'Debes indicar quickReplyId o text',
  });

export const UpdateWhatsAppHandoffSchema = z.object({
  aiEnabled: z.boolean(),
  status: WhatsAppConversationStatusSchema.optional(),
});

export const WhatsAppMessageItemSchema = z.object({
  id: z.string().uuid(),
  conversationId: z.string().uuid(),
  externalMessageId: z.string().nullable(),
  direction: WhatsAppMessageDirectionSchema,
  sender: WhatsAppMessageSenderSchema,
  body: z.string(),
  createdAt: z.string().datetime(),
});

export const WhatsAppConversationItemSchema = z.object({
  id: z.string().uuid(),
  phoneNumber: z.string(),
  contactName: z.string().nullable(),
  aiEnabled: z.boolean(),
  status: WhatsAppConversationStatusSchema,
  lastMessageAt: z.string().datetime(),
});

export const WhatsAppConfigStatusSchema = z.object({
  cloudApiReady: z.boolean(),
  webhookSignatureEnforced: z.boolean(),
  aiBotEnabled: z.boolean(),
  externalLlmConfigured: z.boolean(),
});

export type WhatsAppQuickReply = z.infer<typeof WhatsAppQuickReplySchema>;
export type CreateWhatsAppQuickReply = z.infer<typeof CreateWhatsAppQuickReplySchema>;
export type UpdateWhatsAppQuickReply = z.infer<typeof UpdateWhatsAppQuickReplySchema>;
export type SendWhatsAppMessage = z.infer<typeof SendWhatsAppMessageSchema>;
export type UpdateWhatsAppHandoff = z.infer<typeof UpdateWhatsAppHandoffSchema>;
export type WhatsAppMessageItem = z.infer<typeof WhatsAppMessageItemSchema>;
export type WhatsAppConversationItem = z.infer<typeof WhatsAppConversationItemSchema>;
export type WhatsAppConfigStatus = z.infer<typeof WhatsAppConfigStatusSchema>;
