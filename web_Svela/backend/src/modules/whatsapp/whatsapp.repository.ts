import { Injectable } from '@nestjs/common';

import { PrismaService } from '../../prisma';

import type {
  Prisma,
  WhatsAppConversation,
  WhatsAppConversationStatus,
  WhatsAppMessage,
  WhatsAppMessageDirection,
  WhatsAppMessageSender,
  WhatsAppQuickReply,
} from '@prisma/client';

@Injectable()
export class WhatsAppRepository {
  public constructor(private readonly prisma: PrismaService) {}

  public async listQuickReplies(activeOnly = false): Promise<WhatsAppQuickReply[]> {
    return this.prisma.whatsAppQuickReply.findMany({
      where: { deletedAt: null, ...(activeOnly ? { isActive: true } : {}) },
      orderBy: [{ order: 'asc' }, { createdAt: 'asc' }],
    });
  }

  public async findQuickReplyById(id: string): Promise<WhatsAppQuickReply | null> {
    return this.prisma.whatsAppQuickReply.findFirst({ where: { id, deletedAt: null } });
  }

  public async createQuickReply(data: Prisma.WhatsAppQuickReplyCreateInput): Promise<WhatsAppQuickReply> {
    return this.prisma.whatsAppQuickReply.create({ data });
  }

  public async updateQuickReply(
    id: string,
    data: Prisma.WhatsAppQuickReplyUpdateInput,
  ): Promise<WhatsAppQuickReply> {
    return this.prisma.whatsAppQuickReply.update({ where: { id }, data });
  }

  public async softDeleteQuickReply(id: string): Promise<WhatsAppQuickReply> {
    return this.prisma.whatsAppQuickReply.update({
      where: { id },
      data: { deletedAt: new Date(), isActive: false },
    });
  }

  public async upsertConversation(phoneNumber: string, contactName?: string): Promise<WhatsAppConversation> {
    return this.prisma.whatsAppConversation.upsert({
      where: { phoneNumber },
      update: {
        lastMessageAt: new Date(),
        ...(contactName ? { contactName } : {}),
      },
      create: { phoneNumber, contactName: contactName ?? null },
    });
  }

  public async findConversationById(id: string): Promise<WhatsAppConversation | null> {
    return this.prisma.whatsAppConversation.findFirst({ where: { id, deletedAt: null } });
  }

  public async listConversations(limit = 50): Promise<WhatsAppConversation[]> {
    return this.prisma.whatsAppConversation.findMany({
      where: { deletedAt: null },
      orderBy: { lastMessageAt: 'desc' },
      take: limit,
    });
  }

  public async updateHandoff(
    id: string,
    aiEnabled: boolean,
    status?: WhatsAppConversationStatus,
  ): Promise<WhatsAppConversation> {
    return this.prisma.whatsAppConversation.update({
      where: { id },
      data: { aiEnabled, status: status ?? (aiEnabled ? 'bot' : 'human') },
    });
  }

  public async findMessageByExternalId(externalMessageId: string): Promise<WhatsAppMessage | null> {
    return this.prisma.whatsAppMessage.findUnique({ where: { externalMessageId } });
  }

  public async createMessage(input: {
    conversationId: string;
    externalMessageId?: string | undefined;
    direction: WhatsAppMessageDirection;
    sender: WhatsAppMessageSender;
    body: string;
    metadata?: Prisma.InputJsonValue;
  }): Promise<WhatsAppMessage> {
    return this.prisma.whatsAppMessage.create({
      data: {
        conversationId: input.conversationId,
        externalMessageId: input.externalMessageId ?? null,
        direction: input.direction,
        sender: input.sender,
        body: input.body,
        ...(input.metadata !== undefined ? { metadata: input.metadata } : {}),
      },
    });
  }

  public async listMessages(conversationId: string, limit = 50): Promise<WhatsAppMessage[]> {
    return this.prisma.whatsAppMessage.findMany({
      where: { conversationId, deletedAt: null },
      orderBy: { createdAt: 'asc' },
      take: limit,
    });
  }
}
