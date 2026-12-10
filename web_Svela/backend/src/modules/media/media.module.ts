import { Module } from '@nestjs/common';

import { MediaAdminController } from './media.admin.controller';
import { MediaProcessor } from './media.processor';
import { MediaRepository } from './media.repository';
import { MediaService } from './media.service';

@Module({
  controllers: [MediaAdminController],
  providers: [MediaProcessor, MediaRepository, MediaService],
  exports: [MediaService],
})
export class MediaModule {}
