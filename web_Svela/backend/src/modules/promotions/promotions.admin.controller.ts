import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Post, Put } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

import { Roles } from '../../common';
import { RevalidateOnMutation } from '../revalidation';
import { CreatePromotionDto, UpdatePromotionDto } from './dto/promotion.dto';
import { PromotionsService } from './promotions.service';

import type { Promotion } from '@sandravela/contracts';

@ApiTags('Admin - Promotions')
@ApiBearerAuth('jwt')
@Roles('ADMIN', 'EDITOR')
@RevalidateOnMutation('promotions')
@Controller('admin/promotions')
export class PromotionsAdminController {
  public constructor(private readonly promotionsService: PromotionsService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todas las promociones' })
  public async findAll(): Promise<Promotion[]> {
    return this.promotionsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una promoción por ID' })
  public async findOne(@Param('id') id: string): Promise<Promotion> {
    return this.promotionsService.findById(id);
  }

  @Post()
  @ApiOperation({ summary: 'Crear una nueva promoción' })
  public async create(@Body() dto: CreatePromotionDto): Promise<Promotion> {
    return this.promotionsService.create(dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar una promoción' })
  public async update(
    @Param('id') id: string,
    @Body() dto: UpdatePromotionDto,
  ): Promise<Promotion> {
    return this.promotionsService.update(id, dto);
  }

  @Post(':id/pause')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Pausar una promoción' })
  public async pause(@Param('id') id: string): Promise<Promotion> {
    return this.promotionsService.pause(id);
  }

  @Post(':id/activate')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Activar una promoción' })
  public async activate(@Param('id') id: string): Promise<Promotion> {
    return this.promotionsService.activate(id);
  }

  @Post(':id/duplicate')
  @ApiOperation({ summary: 'Duplicar una promoción como borrador' })
  public async duplicate(@Param('id') id: string): Promise<Promotion> {
    return this.promotionsService.duplicate(id);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar lógicamente una promoción' })
  public async remove(@Param('id') id: string): Promise<void> {
    await this.promotionsService.remove(id);
  }
}
