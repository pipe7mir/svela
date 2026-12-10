import { Module } from '@nestjs/common';

import { TestimonialsAdminController } from './testimonials.admin.controller';
import { TestimonialsController } from './testimonials.controller';
import { TestimonialsRepository } from './testimonials.repository';
import { TestimonialsService } from './testimonials.service';

@Module({
  controllers: [TestimonialsController, TestimonialsAdminController],
  providers: [TestimonialsRepository, TestimonialsService],
  exports: [TestimonialsService],
})
export class TestimonialsModule {}
