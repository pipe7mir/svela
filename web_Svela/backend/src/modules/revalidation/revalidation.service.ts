import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { OnEvent } from '@nestjs/event-emitter';

import { REVALIDATE_EVENT, RevalidateEventPayload } from './revalidation.events';

import type { EnvConfig } from '../../config';

const MAX_RETRIES = 3;
const BASE_DELAY_MS = 500;

@Injectable()
export class RevalidationService {
  private readonly logger = new Logger(RevalidationService.name);

  public constructor(private readonly configService: ConfigService<EnvConfig, true>) {}

  @OnEvent(REVALIDATE_EVENT)
  public async handleRevalidate(payload: RevalidateEventPayload): Promise<void> {
    const webUrl = this.configService.get('WEB_URL', { infer: true });
    const secret = this.configService.get('REVALIDATE_SECRET', { infer: true });
    const endpoint = `${webUrl}/api/revalidate`;

    for (let attempt = 1; attempt <= MAX_RETRIES; attempt += 1) {
      const ok = await this.sendRevalidateRequest({ endpoint, secret, tag: payload.tag });
      if (ok) {
        return;
      }
      if (attempt < MAX_RETRIES) {
        await this.delay(BASE_DELAY_MS * 2 ** (attempt - 1));
      }
    }
    this.logger.error(`Revalidation failed after ${String(MAX_RETRIES)} attempts for ${payload.tag}`);
  }

  private async sendRevalidateRequest(params: {
    endpoint: string;
    secret: string;
    tag: string;
  }): Promise<boolean> {
    try {
      const response = await fetch(params.endpoint, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-revalidate-secret': params.secret,
        },
        body: JSON.stringify({ tag: params.tag }),
      });
      return response.ok;
    } catch {
      return false;
    }
  }

  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
