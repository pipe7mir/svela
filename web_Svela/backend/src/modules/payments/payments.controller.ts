import {
  Body,
  Controller,
  Get,
  Headers,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Req,
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';

import { Public } from '../../common';
import { CapturePayPalOrderDto, CreatePaymentCheckoutDto } from './dto/payments.dto';
import { PaymentsWebhookService } from './payments-webhook.service';
import { PaymentsService } from './payments.service';
import { PayPalGateway } from './paypal.gateway';

import type { WompiWebhookPayload } from './wompi.gateway';
import type { PaymentCheckoutResponse, PaymentStatus } from '@sandravela/contracts';

interface RawBodyReq {
  rawBody?: Buffer;
}

const CHECKOUT_RATE_LIMIT = 10;
const CHECKOUT_RATE_TTL_MS = 60_000;

@ApiTags('Public - Payments')
@Public()
@Controller('public/payments')
export class PaymentsController {
  public constructor(
    private readonly service: PaymentsService,
    private readonly webhooks: PaymentsWebhookService,
    private readonly paypal: PayPalGateway,
  ) {}

  @Post('checkout')
  @HttpCode(HttpStatus.CREATED)
  @Throttle({ default: { limit: CHECKOUT_RATE_LIMIT, ttl: CHECKOUT_RATE_TTL_MS } })
  @ApiOperation({ summary: 'Crear sesión de pago (Wompi o PayPal) con anticipo obligatorio del 50%' })
  public async createCheckout(@Body() dto: CreatePaymentCheckoutDto): Promise<PaymentCheckoutResponse> {
    return this.service.createCheckout(dto);
  }

  @Post('paypal/capture')
  @HttpCode(HttpStatus.OK)
  @Throttle({ default: { limit: CHECKOUT_RATE_LIMIT, ttl: CHECKOUT_RATE_TTL_MS } })
  @ApiOperation({ summary: 'Capturar orden PayPal y confirmar la cita' })
  public async capturePayPal(
    @Body() dto: CapturePayPalOrderDto,
  ): Promise<{ reference: string; status: PaymentStatus; bookingConfirmed: boolean }> {
    return this.service.capturePayPal(dto, this.paypal);
  }

  @Get(':reference/status')
  @ApiOperation({ summary: 'Consultar estado de anticipo por referencia' })
  public async getStatus(@Param('reference') reference: string): Promise<{
    reference: string;
    status: PaymentStatus;
    depositAmount: number;
    depositPercentage: number;
    currency: string;
    paidAt: string | null;
  }> {
    return this.service.getPublicStatus(reference);
  }

  @Post('webhooks/wompi')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Webhook verificado SHA-256 de Wompi' })
  public async wompiWebhook(
    @Req() req: RawBodyReq,
    @Headers('x-event-checksum') checksum: string | undefined,
    @Body() payload: WompiWebhookPayload,
  ): Promise<{ received: true; duplicate?: boolean }> {
    return this.webhooks.handleWompiWebhook(req.rawBody, checksum, payload);
  }

  @Post('webhooks/paypal')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Webhook verificado criptográficamente de PayPal' })
  public async paypalWebhook(
    @Req() req: RawBodyReq,
    @Headers() headers: Record<string, string | undefined>,
    @Body() payload: Record<string, unknown>,
  ): Promise<{ received: true; duplicate?: boolean }> {
    return this.webhooks.handlePayPalWebhook(req.rawBody, headers, payload);
  }
}
