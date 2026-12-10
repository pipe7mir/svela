import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';

import { Public } from '../../common';
import { CreateLeadDto } from './dto/lead.dto';
import { LeadsService } from './leads.service';

import type { Lead } from '@sandravela/contracts';

const LEADS_RATE_LIMIT = 5;
const LEADS_RATE_TTL_MS = 60_000;

@ApiTags('Public - Leads')
@Public()
@Controller('public/leads')
export class LeadsController {
  public constructor(private readonly leadsService: LeadsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @Throttle({ default: { limit: LEADS_RATE_LIMIT, ttl: LEADS_RATE_TTL_MS } })
  @ApiOperation({ summary: 'Registrar solicitud de contacto con consentimiento Ley 1581' })
  public async create(@Body() dto: CreateLeadDto): Promise<Lead> {
    return this.leadsService.create(dto);
  }
}
