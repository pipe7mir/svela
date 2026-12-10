import { Controller, Get, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

import { Roles } from '../../common';
import { PaymentFilterQueryDto } from './dto/payments.dto';
import { PaymentsService } from './payments.service';
import { PayPalGateway } from './paypal.gateway';
import { WompiGateway } from './wompi.gateway';

import type { PaginatedResult } from '../../prisma';
import type { PaymentsConfigStatus, PaymentTransactionItem } from '@sandravela/contracts';

@ApiTags('Admin - Payments')
@ApiBearerAuth()
@Roles('ADMIN', 'EDITOR')
@Controller('admin/payments')
export class PaymentsAdminController {
  public constructor(
    private readonly service: PaymentsService,
    private readonly wompi: WompiGateway,
    private readonly paypal: PayPalGateway,
  ) {}

  @Get('config-status')
  @ApiOperation({ summary: 'Estado de pasarelas Wompi y PayPal (anticipo 50%)' })
  public getConfigStatus(): PaymentsConfigStatus {
    return this.service.getConfigStatus(this.wompi, this.paypal);
  }

  @Get('summary')
  @ApiOperation({ summary: 'Resumen de anticipos del 50% y reservas confirmadas' })
  public async getSummary(): Promise<{
    approvedCount: number;
    pendingCount: number;
    confirmedDepositsTotal: number;
  }> {
    return this.service.getAdminSummary();
  }

  @Get()
  @ApiOperation({ summary: 'Listar transacciones de anticipos Wompi y PayPal' })
  public async list(
    @Query() query: PaymentFilterQueryDto,
  ): Promise<PaginatedResult<PaymentTransactionItem>> {
    return this.service.listAdmin(query);
  }
}
