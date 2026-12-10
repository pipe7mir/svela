import { Controller, Get } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

import { DashboardService } from './dashboard.service';
import { Roles } from '../../common';

import type { DashboardStats } from '@sandravela/contracts';

@ApiTags('Admin - Dashboard')
@ApiBearerAuth('jwt')
@Roles('ADMIN', 'EDITOR')
@Controller('admin/dashboard')
export class DashboardAdminController {
  public constructor(private readonly dashboardService: DashboardService) {}

  @Get()
  @ApiOperation({ summary: 'Obtener métricas generales de promociones y leads' })
  public async getStats(): Promise<DashboardStats> {
    return this.dashboardService.getStats();
  }
}
