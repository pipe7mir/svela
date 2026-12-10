import { Module } from '@nestjs/common';

import { DashboardAdminController } from './dashboard.admin.controller';
import { DashboardPublicController } from './dashboard.controller';
import { DashboardRepository } from './dashboard.repository';
import { DashboardService } from './dashboard.service';

@Module({
  controllers: [DashboardAdminController, DashboardPublicController],
  providers: [DashboardRepository, DashboardService],
  exports: [DashboardService],
})
export class DashboardModule {}
