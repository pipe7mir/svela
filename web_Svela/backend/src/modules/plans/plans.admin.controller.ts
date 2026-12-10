import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Post, Put, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

import { PaginationQueryDto, Roles } from '../../common';
import { RevalidateOnMutation } from '../revalidation';
import { CreatePlanDto, UpdatePlanDto } from './dto/plan.dto';
import { PlansService } from './plans.service';

import type { PaginatedResult } from '../../prisma';
import type { Plan } from '@sandravela/contracts';

@ApiTags('Admin - Plans')
@ApiBearerAuth('jwt')
@Roles('ADMIN', 'EDITOR')
@RevalidateOnMutation('plans')
@Controller('admin/plans')
export class PlansAdminController {
  public constructor(private readonly plansService: PlansService) {}

  @Get()
  @ApiOperation({ summary: 'Listar planes paginados' })
  public async findAll(@Query() query: PaginationQueryDto): Promise<PaginatedResult<Plan>> {
    return this.plansService.findAll(query);
  }

  @Post()
  @ApiOperation({ summary: 'Crear plan' })
  public async create(@Body() dto: CreatePlanDto): Promise<Plan> {
    return this.plansService.create(dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar plan' })
  public async update(@Param('id') id: string, @Body() dto: UpdatePlanDto): Promise<Plan> {
    return this.plansService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar lógicamente un plan' })
  public async remove(@Param('id') id: string): Promise<void> {
    await this.plansService.remove(id);
  }
}
