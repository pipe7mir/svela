import { Module } from '@nestjs/common';

import { PromotionsAdminController } from './promotions.admin.controller';
import { PromotionsController } from './promotions.controller';
import { PromotionsRepository } from './promotions.repository';
import { PromotionsScheduler } from './promotions.scheduler';
import { PromotionsService } from './promotions.service';

@Module({
  controllers: [PromotionsController, PromotionsAdminController],
  providers: [PromotionsRepository, PromotionsService, PromotionsScheduler],
  exports: [PromotionsService, PromotionsRepository],
})
export class PromotionsModule {}
