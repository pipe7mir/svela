import { Module } from '@nestjs/common';

import { WhatsAppAiService } from './whatsapp-ai.service';
import { WhatsAppCloudClient } from './whatsapp-cloud.client';
import { WhatsAppWebhookService } from './whatsapp-webhook.service';
import { WhatsAppAdminController } from './whatsapp.admin.controller';
import { WhatsAppRepository } from './whatsapp.repository';
import { WhatsAppService } from './whatsapp.service';
import { WhatsAppWebhookController } from './whatsapp.webhook.controller';

@Module({
  controllers: [WhatsAppWebhookController, WhatsAppAdminController],
  providers: [
    WhatsAppRepository,
    WhatsAppCloudClient,
    WhatsAppAiService,
    WhatsAppWebhookService,
    WhatsAppService,
  ],
  exports: [WhatsAppService, WhatsAppAiService],
})
export class WhatsAppModule {}
