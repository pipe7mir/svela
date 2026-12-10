import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { TestimonialsService } from './testimonials.service';
import { Public, PublicCache } from '../../common';

import type { Testimonial } from '@sandravela/contracts';

@ApiTags('Public - Testimonials')
@Public()
@PublicCache()
@Controller('public/testimonials')
export class TestimonialsController {
  public constructor(private readonly testimonialsService: TestimonialsService) {}

  @Get()
  @ApiOperation({ summary: 'Listar testimonios publicados con consentimiento' })
  public async findAll(): Promise<Testimonial[]> {
    return this.testimonialsService.findPublic();
  }
}
