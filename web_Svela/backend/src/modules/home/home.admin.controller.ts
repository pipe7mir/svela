import { Body, Controller, Get, Put } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

import { Roles } from '../../common';
import { RevalidateOnMutation } from '../revalidation';
import { UpdateHomeContentDto } from './dto/home.dto';
import { HomeService } from './home.service';

import type { HomeContent } from '@sandravela/contracts';

@ApiTags('Admin - Home')
@ApiBearerAuth('jwt')
@Roles('ADMIN', 'EDITOR')
@RevalidateOnMutation('home')
@Controller('admin/home')
export class HomeAdminController {
  public constructor(private readonly homeService: HomeService) {}

  @Get()
  @ApiOperation({ summary: 'Obtener contenido del inicio' })
  public async get(): Promise<HomeContent> {
    return this.homeService.get();
  }

  @Put()
  @ApiOperation({ summary: 'Actualizar contenido del inicio' })
  public async update(@Body() dto: UpdateHomeContentDto): Promise<HomeContent> {
    return this.homeService.update(dto);
  }
}
