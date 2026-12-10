import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { PlansService } from './plans.service';
import { Public, PublicCache } from '../../common';

import type { Plan } from '@sandravela/contracts';

@ApiTags('Public - Plans')
@Public()
@PublicCache()
@Controller('public/plans')
export class PlansController {
  public constructor(private readonly plansService: PlansService) {}

  @Get()
  @ApiOperation({ summary: 'Listar planes y paquetes activos' })
  public async findAll(): Promise<Plan[]> {
    return this.plansService.findPublic();
  }
}
