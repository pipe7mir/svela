import { Body, Controller, Get, HttpCode, HttpStatus, Param, Post, Query } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { PromotionPlacementSchema } from '@sandravela/contracts';

import { Public, PublicCache } from '../../common';
import { TrackPromotionDto } from './dto/promotion.dto';
import { PromotionsService } from './promotions.service';

import type { Promotion } from '@sandravela/contracts';

@ApiTags('Public - Promotions')
@Public()
@Controller('public/promotions')
export class PromotionsController {
  public constructor(private readonly promotionsService: PromotionsService) {}

  @Get('active')
  @PublicCache()
  @ApiOperation({ summary: 'Obtener promociones activas filtradas por ubicación' })
  @ApiQuery({ name: 'placement', required: false, enum: ['topbar', 'hero', 'plans', 'popup'] })
  public async findActive(@Query('placement') placement?: string): Promise<Promotion[]> {
    const parsed = placement !== undefined ? PromotionPlacementSchema.parse(placement) : undefined;
    return this.promotionsService.findActive(parsed);
  }

  @Post(':id/track')
  @HttpCode(HttpStatus.NO_CONTENT)
  @Throttle({ default: { limit: 30, ttl: 60_000 } })
  @ApiOperation({ summary: 'Registrar vista o clic de una promoción' })
  public async track(@Param('id') id: string, @Body() dto: TrackPromotionDto): Promise<void> {
    await this.promotionsService.track(id, dto);
  }
}
