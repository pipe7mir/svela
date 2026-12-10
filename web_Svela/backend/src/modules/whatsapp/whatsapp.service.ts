import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';

import { WhatsAppAiService } from './whatsapp-ai.service';
import { WhatsAppCloudClient } from './whatsapp-cloud.client';
import {
  renderQuickReplyTemplate,
  toConversationContract,
  toMessageContract,
  toQuickReplyContract,
} from './whatsapp.mapper';
import { WhatsAppRepository } from './whatsapp.repository';

import type {
  CreateWhatsAppQuickReply,
  SendWhatsAppMessage,
  UpdateWhatsAppHandoff,
  UpdateWhatsAppQuickReply,
  WhatsAppConfigStatus,
  WhatsAppConversationItem,
  WhatsAppMessageItem,
  WhatsAppQuickReply,
} from '@sandravela/contracts';

@Injectable()
export class WhatsAppService {
  public constructor(
    private readonly repo: WhatsAppRepository,
    private readonly cloud: WhatsAppCloudClient,
    private readonly ai: WhatsAppAiService,
  ) {}

  public getConfigStatus(): WhatsAppConfigStatus {
    return {
      cloudApiReady: this.cloud.isConfigured(),
      webhookSignatureEnforced: this.cloud.isSignatureEnforced(),
      aiBotEnabled: this.ai.isBotEnabled(),
      externalLlmConfigured: this.ai.isExternalLlmConfigured(),
    };
  }

  public async listQuickReplies(): Promise<WhatsAppQuickReply[]> {
    const rows = await this.repo.listQuickReplies(false);
    return rows.map(toQuickReplyContract);
  }

  public async createQuickReply(dto: CreateWhatsAppQuickReply): Promise<WhatsAppQuickReply> {
    const created = await this.repo.createQuickReply({
      title: dto.title,
      shortcut: dto.shortcut.toLowerCase(),
      category: dto.category,
      content: dto.content,
      isActive: dto.isActive,
      order: dto.order,
    });
    return toQuickReplyContract(created);
  }

  public async updateQuickReply(id: string, dto: UpdateWhatsAppQuickReply): Promise<WhatsAppQuickReply> {
    if (!(await this.repo.findQuickReplyById(id))) {
      throw new NotFoundException('Respuesta rápida no encontrada');
    }
    const updated = await this.repo.updateQuickReply(id, {
      ...(dto.title !== undefined ? { title: dto.title } : {}),
      ...(dto.shortcut !== undefined ? { shortcut: dto.shortcut.toLowerCase() } : {}),
      ...(dto.category !== undefined ? { category: dto.category } : {}),
      ...(dto.content !== undefined ? { content: dto.content } : {}),
      ...(dto.isActive !== undefined ? { isActive: dto.isActive } : {}),
      ...(dto.order !== undefined ? { order: dto.order } : {}),
    });
    return toQuickReplyContract(updated);
  }

  public async deleteQuickReply(id: string): Promise<{ deleted: true }> {
    if (!(await this.repo.findQuickReplyById(id))) {
      throw new NotFoundException('Respuesta rápida no encontrada');
    }
    await this.repo.softDeleteQuickReply(id);
    return { deleted: true };
  }

  public async sendMessage(dto: SendWhatsAppMessage): Promise<{
    message: WhatsAppMessageItem;
    deliveryMode: 'cloud_api' | 'dry_run';
  }> {
    let bodyText = dto.text?.trim() ?? '';
    if (dto.quickReplyId) {
      const tpl = await this.repo.findQuickReplyById(dto.quickReplyId);
      if (!tpl) {
        throw new NotFoundException('Respuesta rápida no encontrada');
      }
      bodyText = renderQuickReplyTemplate(tpl.content, dto.variables);
    }
    if (!bodyText) {
      throw new BadRequestException('El mensaje no puede estar vacío');
    }
    const conv = await this.repo.upsertConversation(dto.phoneNumber);
    const sendResult = await this.cloud.sendText(dto.phoneNumber, bodyText);
    const saved = await this.repo.createMessage({
      conversationId: conv.id,
      externalMessageId: sendResult.externalMessageId,
      direction: 'outbound',
      sender: 'admin',
      body: bodyText,
    });
    return { message: toMessageContract(saved), deliveryMode: sendResult.mode };
  }

  public async listConversations(): Promise<WhatsAppConversationItem[]> {
    const rows = await this.repo.listConversations();
    return rows.map(toConversationContract);
  }

  public async listMessages(conversationId: string): Promise<WhatsAppMessageItem[]> {
    if (!(await this.repo.findConversationById(conversationId))) {
      throw new NotFoundException('Conversación no encontrada');
    }
    const rows = await this.repo.listMessages(conversationId);
    return rows.map(toMessageContract);
  }

  public async updateHandoff(
    conversationId: string,
    dto: UpdateWhatsAppHandoff,
  ): Promise<WhatsAppConversationItem> {
    if (!(await this.repo.findConversationById(conversationId))) {
      throw new NotFoundException('Conversación no encontrada');
    }
    const updated = await this.repo.updateHandoff(conversationId, dto.aiEnabled, dto.status);
    return toConversationContract(updated);
  }
}
