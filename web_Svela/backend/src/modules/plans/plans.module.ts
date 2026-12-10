import { Module } from '@nestjs/common';

import { PlansAdminController } from './plans.admin.controller';
import { PlansController } from './plans.controller';
import { PlansRepository } from './plans.repository';
import { PlansService } from './plans.service';

@Module({
  controllers: [PlansController, PlansAdminController],
  providers: [PlansRepository, PlansService],
  exports: [PlansService, PlansRepository],
})
export class PlansModule {}
