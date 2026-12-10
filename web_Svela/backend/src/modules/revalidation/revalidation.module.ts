import { Module } from '@nestjs/common';

import { RevalidationInterceptor } from './revalidation.interceptor';
import { RevalidationService } from './revalidation.service';

@Module({
  providers: [RevalidationService, RevalidationInterceptor],
  exports: [RevalidationService, RevalidationInterceptor],
})
export class RevalidationModule {}
