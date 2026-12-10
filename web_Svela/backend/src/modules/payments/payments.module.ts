import { Module } from '@nestjs/common';

import { PaymentsCheckoutService } from './payments-checkout.service';
import { PaymentsWebhookService } from './payments-webhook.service';
import { PaymentsAdminController } from './payments.admin.controller';
import { PaymentsController } from './payments.controller';
import { PaymentsRepository } from './payments.repository';
import { PaymentsService } from './payments.service';
import { PayPalGateway } from './paypal.gateway';
import { WompiGateway } from './wompi.gateway';

@Module({
  controllers: [PaymentsController, PaymentsAdminController],
  providers: [
    PaymentsRepository,
    WompiGateway,
    PayPalGateway,
    PaymentsCheckoutService,
    PaymentsWebhookService,
    PaymentsService,
  ],
  exports: [PaymentsService],
})
export class PaymentsModule {}
