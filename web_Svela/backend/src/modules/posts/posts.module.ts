import { Module } from '@nestjs/common';

import { PostsAdminController } from './posts.admin.controller';
import { PostsController } from './posts.controller';
import { PostsRepository } from './posts.repository';
import { PostsService } from './posts.service';

@Module({
  controllers: [PostsController, PostsAdminController],
  providers: [PostsRepository, PostsService],
  exports: [PostsService],
})
export class PostsModule {}
