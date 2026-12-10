import { createHmac, timingSafeEqual } from 'node:crypto';

import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import type { EnvConfig } from '../../config';

const GRAPH_BASE_URL = 'https://graph.facebook.com/v21.0';
const REQUEST_TIMEOUT_MS = 8000;

export interface WhatsAppSendResult {
  sent: boolean;
  mode: 'cloud_api' | 'dry_run';
  externalMessageId: string;
}

@Injectable()
export class WhatsAppCloudClient {
  private readonly logger = new Logger(WhatsAppCloudClient.name);

  public constructor(private readonly config: ConfigService<EnvConfig, true>) {}

  public isConfigured(): boolean {
    const phoneId = this.config.get('WHATSAPP_PHONE_NUMBER_ID', { infer: true });
    const token = this.config.get('WHATSAPP_ACCESS_TOKEN', { infer: true });
    return Boolean(phoneId && token);
  }

  public isSignatureEnforced(): boolean {
    const secret = this.config.get('WHATSAPP_APP_SECRET', { infer: true });
    return typeof secret === 'string' && secret.length > 0;
  }

  public verifyChallenge(mode?: string, token?: string): boolean {
    if (mode !== 'subscribe' || !token) {
      return false;
    }
    return this.safeEqual(token, this.config.get('WHATSAPP_VERIFY_TOKEN', { infer: true }));
  }

  public verifySignature(rawBody: Buffer | undefined, signatureHeader?: string): boolean {
    const secret = this.config.get('WHATSAPP_APP_SECRET', { infer: true });
    if (!secret) {
      return this.config.get('NODE_ENV', { infer: true }) !== 'production';
    }
    if (!rawBody || !signatureHeader?.startsWith('sha256=')) {
      return false;
    }
    const digest = `sha256=${createHmac('sha256', secret).update(rawBody).digest('hex')}`;
    return this.safeEqual(digest, signatureHeader);
  }

  public async sendText(to: string, body: string): Promise<WhatsAppSendResult> {
    const phoneId = this.config.get('WHATSAPP_PHONE_NUMBER_ID', { infer: true });
    const token = this.config.get('WHATSAPP_ACCESS_TOKEN', { infer: true });
    if (!phoneId || !token) {
      const dryId = `dryrun-${String(Date.now())}`;
      this.logger.log(`WhatsApp dry-run outbound message (${dryId})`);
      return { sent: true, mode: 'dry_run', externalMessageId: dryId };
    }
    const res = await fetch(`${GRAPH_BASE_URL}/${phoneId}/messages`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        recipient_type: 'individual',
        to: to.replace(/^\+/, ''),
        type: 'text',
        text: { preview_url: false, body },
      }),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    if (!res.ok) {
      throw new Error(`WhatsApp Cloud API error: ${String(res.status)}`);
    }
    const data = (await res.json()) as { messages?: Array<{ id?: string }> };
    return {
      sent: true,
      mode: 'cloud_api',
      externalMessageId: data.messages?.[0]?.id ?? `wamid-${String(Date.now())}`,
    };
  }

  private safeEqual(a: string, b: string): boolean {
    const bufA = Buffer.from(a);
    const bufB = Buffer.from(b);
    return bufA.length === bufB.length && timingSafeEqual(bufA, bufB);
  }
}
