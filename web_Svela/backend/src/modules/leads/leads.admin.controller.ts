import { Body, Controller, Get, Header, Param, Patch, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

import { Roles } from '../../common';
import { LeadFilterQueryDto, UpdateLeadDto } from './dto/lead.dto';
import { LeadsService } from './leads.service';

import type { PaginatedResult } from '../../prisma';
import type { Lead, LeadStatus } from '@sandravela/contracts';

@ApiTags('Admin - Leads')
@ApiBearerAuth('jwt')
@Roles('ADMIN', 'EDITOR')
@Controller('admin/leads')
export class LeadsAdminController {
  public constructor(private readonly leadsService: LeadsService) {}

  @Get()
  @ApiOperation({ summary: 'Listar leads paginados con filtro opcional por estado' })
  public async findAll(@Query() query: LeadFilterQueryDto): Promise<PaginatedResult<Lead>> {
    return this.leadsService.findAll({ page: query.page, limit: query.limit }, query.status);
  }

  @Get('export')
  @Header('Content-Type', 'text/csv; charset=utf-8')
  @Header('Content-Disposition', 'attachment; filename="leads.csv"')
  @ApiOperation({ summary: 'Exportar leads a CSV' })
  public async exportCsv(@Query('status') status?: LeadStatus): Promise<string> {
    return this.leadsService.exportCsv(status);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar estado de un lead' })
  public async updateStatus(@Param('id') id: string, @Body() dto: UpdateLeadDto): Promise<Lead> {
    return this.leadsService.updateStatus(id, dto);
  }
}
