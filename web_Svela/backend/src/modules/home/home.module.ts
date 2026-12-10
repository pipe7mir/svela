import { Module } from '@nestjs/common';

import { HomeAdminController } from './home.admin.controller';
import { HomeController } from './home.controller';
import { HomeRepository } from './home.repository';
import { HomeService } from './home.service';

@Module({
  controllers: [HomeController, HomeAdminController],
  providers: [HomeRepository, HomeService],
  exports: [HomeService],
})
export class HomeModule {}
