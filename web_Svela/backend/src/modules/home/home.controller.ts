import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { HomeService } from './home.service';
import { Public, PublicCache } from '../../common';

import type { HomeContent } from '@sandravela/contracts';

@ApiTags('Public - Home')
@Public()
@PublicCache()
@Controller('public/home')
export class HomeController {
  public constructor(private readonly homeService: HomeService) {}

  @Get()
  @ApiOperation({ summary: 'Obtener contenido público del inicio (hero y biografía)' })
  public async get(): Promise<HomeContent> {
    return this.homeService.get();
  }
}
