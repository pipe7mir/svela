import {
  Body,
  Controller,
  Get,
  Headers,
  HttpCode,
  HttpStatus,
  Post,
  Query,
  Req,
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';

import { MetaWebhookPayload, WhatsAppWebhookService } from './whatsapp-webhook.service';
import { Public } from '../../common';

interface RawBodyReq {
  rawBody?: Buffer;
}

const WEBHOOK_RATE_LIMIT = 60;
const WEBHOOK_RATE_TTL_MS = 60_000;

@ApiTags('Public - WhatsApp Webhook')
@Public()
@Controller('public/whatsapp/webhook')
export class WhatsAppWebhookController {
  public constructor(private readonly service: WhatsAppWebhookService) {}

  @Get()
  @ApiOperation({ summary: 'Verificación de webhook Meta WhatsApp Cloud API' })
  public verify(
    @Query('hub.mode') mode?: string,
    @Query('hub.verify_token') token?: string,
    @Query('hub.challenge') challenge?: string,
  ): string {
    return this.service.verifyWebhook(mode, token, challenge);
  }

  @Post()
  @HttpCode(HttpStatus.OK)
  @Throttle({ default: { limit: WEBHOOK_RATE_LIMIT, ttl: WEBHOOK_RATE_TTL_MS } })
  @ApiOperation({ summary: 'Recepción de mensajes WhatsApp con firma HMAC y bot IA' })
  public async receive(
    @Req() req: RawBodyReq,
    @Headers('x-hub-signature-256') signature: string | undefined,
    @Body() payload: MetaWebhookPayload,
  ): Promise<{ processed: number }> {
    return this.service.handleIncomingWebhook(req.rawBody, signature, payload);
  }
}
