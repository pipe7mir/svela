import { Module } from '@nestjs/common';

import { FaqsAdminController } from './faqs.admin.controller';
import { FaqsController } from './faqs.controller';
import { FaqsRepository } from './faqs.repository';
import { FaqsService } from './faqs.service';

@Module({
  controllers: [FaqsController, FaqsAdminController],
  providers: [FaqsRepository, FaqsService],
  exports: [FaqsService],
})
export class FaqsModule {}
