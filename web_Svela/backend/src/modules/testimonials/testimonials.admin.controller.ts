import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Post, Put, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

import { PaginationQueryDto, Roles } from '../../common';
import { CreateTestimonialDto, UpdateTestimonialDto } from './dto/testimonial.dto';
import { TestimonialsService } from './testimonials.service';

import type { PaginatedResult } from '../../prisma';
import type { Testimonial } from '@sandravela/contracts';

@ApiTags('Admin - Testimonials')
@ApiBearerAuth('jwt')
@Roles('ADMIN', 'EDITOR')
@Controller('admin/testimonials')
export class TestimonialsAdminController {
  public constructor(private readonly testimonialsService: TestimonialsService) {}

  @Get()
  @ApiOperation({ summary: 'Listar testimonios paginados' })
  public async findAll(@Query() query: PaginationQueryDto): Promise<PaginatedResult<Testimonial>> {
    return this.testimonialsService.findAll(query);
  }

  @Post()
  @ApiOperation({ summary: 'Crear testimonio' })
  public async create(@Body() dto: CreateTestimonialDto): Promise<Testimonial> {
    return this.testimonialsService.create(dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar testimonio' })
  public async update(
    @Param('id') id: string,
    @Body() dto: UpdateTestimonialDto,
  ): Promise<Testimonial> {
    return this.testimonialsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar lógicamente un testimonio' })
  public async remove(@Param('id') id: string): Promise<void> {
    await this.testimonialsService.remove(id);
  }
}
