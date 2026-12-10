import { Body, Controller, Get, Put } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

import { Roles } from '../../common';
import { RevalidateOnMutation } from '../revalidation';
import { UpdateSettingsDto } from './dto/settings.dto';
import { SettingsService } from './settings.service';

import type { Settings } from '@sandravela/contracts';

@ApiTags('Admin - Settings')
@ApiBearerAuth('jwt')
@Roles('ADMIN', 'EDITOR')
@RevalidateOnMutation('settings')
@Controller('admin/settings')
export class SettingsAdminController {
  public constructor(private readonly settingsService: SettingsService) {}

  @Get()
  @ApiOperation({ summary: 'Obtener configuración del sitio' })
  public async get(): Promise<Settings> {
    return this.settingsService.get();
  }

  @Put()
  @ApiOperation({ summary: 'Actualizar configuración del sitio' })
  public async update(@Body() dto: UpdateSettingsDto): Promise<Settings> {
    return this.settingsService.update(dto);
  }
}
