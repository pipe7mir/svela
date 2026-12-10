import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Post, Put, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

import { PaginationQueryDto, Roles } from '../../common';
import { RevalidateOnMutation } from '../revalidation';
import { CreateServiceDto, UpdateServiceDto } from './dto/service.dto';
import { ServicesService } from './services.service';

import type { PaginatedResult } from '../../prisma';
import type { Service } from '@sandravela/contracts';

@ApiTags('Admin - Services')
@ApiBearerAuth('jwt')
@Roles('ADMIN', 'EDITOR')
@RevalidateOnMutation('services')
@Controller('admin/services')
export class ServicesAdminController {
  public constructor(private readonly servicesService: ServicesService) {}

  @Get()
  @ApiOperation({ summary: 'Listar servicios paginados' })
  public async findAll(@Query() query: PaginationQueryDto): Promise<PaginatedResult<Service>> {
    return this.servicesService.findAll(query);
  }

  @Post()
  @ApiOperation({ summary: 'Crear servicio' })
  public async create(@Body() dto: CreateServiceDto): Promise<Service> {
    return this.servicesService.create(dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar servicio' })
  public async update(@Param('id') id: string, @Body() dto: UpdateServiceDto): Promise<Service> {
    return this.servicesService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar lógicamente un servicio' })
  public async remove(@Param('id') id: string): Promise<void> {
    await this.servicesService.remove(id);
  }
}
