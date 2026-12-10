import { Body, Controller, Headers, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';

import { DashboardService } from './dashboard.service';
import { RecordVisitDto } from './dto/record-visit.dto';
import { Public } from '../../common';

@ApiTags('Public - Analytics')
@Public()
@Controller('public/analytics')
export class DashboardPublicController {
  public constructor(private readonly dashboardService: DashboardService) {}

  @Post('visit')
  @HttpCode(HttpStatus.NO_CONTENT)
  @Throttle({ default: { limit: 20, ttl: 60_000 } })
  @ApiOperation({ summary: 'Registrar visita pública anónima (dispositivo y país)' })
  public async recordVisit(
    @Body() dto: RecordVisitDto,
    @Headers() headers: Record<string, string | undefined>,
  ): Promise<void> {
    await this.dashboardService.recordVisit({
      path: dto.path,
      userAgent: headers['user-agent'] ?? '',
      countryHeader: headers['cf-ipcountry'] ?? headers['x-vercel-ip-country'] ?? headers['x-country'],
    });
  }
}
