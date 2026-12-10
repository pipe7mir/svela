import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { SettingsService } from './settings.service';
import { Public, PublicCache } from '../../common';

import type { Settings } from '@sandravela/contracts';

@ApiTags('Public - Settings')
@Public()
@PublicCache()
@Controller('public/settings')
export class SettingsController {
  public constructor(private readonly settingsService: SettingsService) {}

  @Get()
  @ApiOperation({ summary: 'Obtener configuración pública del sitio' })
  public async get(): Promise<Settings> {
    return this.settingsService.get();
  }
}
