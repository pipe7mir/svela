import { Controller, Get, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { ServicesService } from './services.service';
import { Public, PublicCache } from '../../common';

import type { Service } from '@sandravela/contracts';

@ApiTags('Public - Services')
@Public()
@PublicCache()
@Controller('public/services')
export class ServicesController {
  public constructor(private readonly servicesService: ServicesService) {}

  @Get()
  @ApiOperation({ summary: 'Listar servicios activos' })
  public async findAll(): Promise<Service[]> {
    return this.servicesService.findPublic();
  }

  @Get(':slug')
  @ApiOperation({ summary: 'Obtener detalle de un servicio por slug' })
  public async findBySlug(@Param('slug') slug: string): Promise<Service> {
    return this.servicesService.findBySlug(slug);
  }
}
