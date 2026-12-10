import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { FaqsService } from './faqs.service';
import { Public, PublicCache } from '../../common';

import type { Faq } from '@sandravela/contracts';

@ApiTags('Public - FAQs')
@Public()
@PublicCache()
@Controller('public/faqs')
export class FaqsController {
  public constructor(private readonly faqsService: FaqsService) {}

  @Get()
  @ApiOperation({ summary: 'Listar preguntas frecuentes publicadas' })
  public async findAll(): Promise<Faq[]> {
    return this.faqsService.findPublic();
  }
}
