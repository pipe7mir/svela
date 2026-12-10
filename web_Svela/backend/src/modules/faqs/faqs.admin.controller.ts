import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Post, Put, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

import { PaginationQueryDto, Roles } from '../../common';
import { RevalidateOnMutation } from '../revalidation';
import { CreateFaqDto, UpdateFaqDto } from './dto/faq.dto';
import { FaqsService } from './faqs.service';

import type { PaginatedResult } from '../../prisma';
import type { Faq } from '@sandravela/contracts';

@ApiTags('Admin - FAQs')
@ApiBearerAuth('jwt')
@Roles('ADMIN', 'EDITOR')
@RevalidateOnMutation('faqs')
@Controller('admin/faqs')
export class FaqsAdminController {
  public constructor(private readonly faqsService: FaqsService) {}

  @Get()
  @ApiOperation({ summary: 'Listar FAQs paginadas' })
  public async findAll(@Query() query: PaginationQueryDto): Promise<PaginatedResult<Faq>> {
    return this.faqsService.findAll(query);
  }

  @Post()
  @ApiOperation({ summary: 'Crear FAQ' })
  public async create(@Body() dto: CreateFaqDto): Promise<Faq> {
    return this.faqsService.create(dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar FAQ' })
  public async update(@Param('id') id: string, @Body() dto: UpdateFaqDto): Promise<Faq> {
    return this.faqsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar lógicamente una FAQ' })
  public async remove(@Param('id') id: string): Promise<void> {
    await this.faqsService.remove(id);
  }
}
