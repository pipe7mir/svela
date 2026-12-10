import { Module } from '@nestjs/common';

import { ServicesAdminController } from './services.admin.controller';
import { ServicesController } from './services.controller';
import { ServicesRepository } from './services.repository';
import { ServicesService } from './services.service';

@Module({
  controllers: [ServicesController, ServicesAdminController],
  providers: [ServicesRepository, ServicesService],
  exports: [ServicesService, ServicesRepository],
})
export class ServicesModule {}
