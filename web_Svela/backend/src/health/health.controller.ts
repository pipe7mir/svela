import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { Public } from '../common';

export interface HealthStatus {
  status: 'ok';
  service: string;
}

@ApiTags('Health')
@Public()
@Controller('health')
export class HealthController {
  @Get()
  @ApiOperation({ summary: 'Verificar estado de la API' })
  public check(): HealthStatus {
    return { status: 'ok', service: 'api' };
  }
}
