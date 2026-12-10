import { Injectable, UnauthorizedException } from '@nestjs/common';

import { WhatsAppAiService } from './whatsapp-ai.service';
import { WhatsAppCloudClient } from './whatsapp-cloud.client';
import { WhatsAppRepository } from './whatsapp.repository';

export interface MetaWebhookPayload {
  entry?: Array<{
    changes?: Array<{
      value?: {
        contacts?: Array<{ profile?: { name?: string } }>;
        messages?: Array<{
          id?: string;
          from?: string;
          type?: string;
          text?: { body?: string };
        }>;
      };
    }>;
  }>;
}

interface InboundMessageInput {
  phone: string;
  body: string;
  externalId?: string | undefined;
  contactName?: string | undefined;
}

@Injectable()
export class WhatsAppWebhookService {
  public constructor(
    private readonly repo: WhatsAppRepository,
    private readonly cloud: WhatsAppCloudClient,
    private readonly ai: WhatsAppAiService,
  ) {}

  public verifyWebhook(mode?: string, token?: string, challenge?: string): string {
    if (!this.cloud.verifyChallenge(mode, token) || !challenge) {
      throw new UnauthorizedException('Verificación de webhook WhatsApp inválida');
    }
    return challenge;
  }

  public async handleIncomingWebhook(
    rawBody: Buffer | undefined,
    signatureHeader: string | undefined,
    payload: MetaWebhookPayload,
  ): Promise<{ processed: number }> {
    if (!this.cloud.verifySignature(rawBody, signatureHeader)) {
      throw new UnauthorizedException('Firma X-Hub-Signature-256 inválida');
    }
    const items = this.extractTextMessages(payload);
    for (const item of items) {
      await this.processInboundText(item);
    }
    return { processed: items.length };
  }

  private extractTextMessages(payload: MetaWebhookPayload): InboundMessageInput[] {
    const changes = (payload.entry ?? []).flatMap((e) => e.changes ?? []);
    return changes.flatMap((change) => {
      const contactName = change.value?.contacts?.[0]?.profile?.name;
      const msgs = change.value?.messages ?? [];
      return msgs
        .filter((m): m is { id?: string; from: string; type: 'text'; text: { body: string } } =>
          Boolean(m.type === 'text' && m.from && m.text?.body),
        )
        .map((m) => ({ phone: m.from, body: m.text.body, externalId: m.id, contactName }));
    });
  }

  private async processInboundText(input: InboundMessageInput): Promise<void> {
    if (input.externalId && (await this.repo.findMessageByExternalId(input.externalId))) {
      return;
    }
    const conv = await this.repo.upsertConversation(input.phone, input.contactName);
    await this.repo.createMessage({
      conversationId: conv.id,
      externalMessageId: input.externalId,
      direction: 'inbound',
      sender: 'user',
      body: input.body,
    });
    if (!conv.aiEnabled || !this.ai.isBotEnabled()) {
      return;
    }
    const reply = await this.ai.generateReply(input.body, conv.contactName ?? undefined);
    const sent = await this.cloud.sendText(input.phone, reply);
    await this.repo.createMessage({
      conversationId: conv.id,
      externalMessageId: sent.externalMessageId,
      direction: 'outbound',
      sender: 'ai_bot',
      body: reply,
    });
  }
}
