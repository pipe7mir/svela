import type { WhatsAppConversation, WhatsAppMessage, WhatsAppQuickReply as PrismaQuickReply } from '@prisma/client';
import type { WhatsAppConversationItem, WhatsAppMessageItem, WhatsAppQuickReply } from '@sandravela/contracts';

export function toQuickReplyContract(row: PrismaQuickReply): WhatsAppQuickReply {
  return {
    id: row.id,
    title: row.title,
    shortcut: row.shortcut,
    category: row.category,
    content: row.content,
    isActive: row.isActive,
    order: row.order,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

export function toConversationContract(row: WhatsAppConversation): WhatsAppConversationItem {
  return {
    id: row.id,
    phoneNumber: row.phoneNumber,
    contactName: row.contactName,
    aiEnabled: row.aiEnabled,
    status: row.status,
    lastMessageAt: row.lastMessageAt.toISOString(),
  };
}

export function toMessageContract(row: WhatsAppMessage): WhatsAppMessageItem {
  return {
    id: row.id,
    conversationId: row.conversationId,
    externalMessageId: row.externalMessageId,
    direction: row.direction,
    sender: row.sender,
    body: row.body,
    createdAt: row.createdAt.toISOString(),
  };
}

export function renderQuickReplyTemplate(
  template: string,
  variables: Record<string, string> = {},
): string {
  return template.replace(/\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g, (match, key: string) => {
    const val = variables[key];
    return typeof val === 'string' && val.trim().length > 0 ? val.trim() : match;
  });
}
