import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import type { EnvConfig } from '../../config';

const TIMEOUT_MS = 10_000;

@Injectable()
export class PayPalGateway {
  private readonly logger = new Logger(PayPalGateway.name);

  public constructor(private readonly config: ConfigService<EnvConfig, true>) {}

  public isConfigured(): boolean {
    const id = this.config.get('PAYPAL_CLIENT_ID', { infer: true });
    const secret = this.config.get('PAYPAL_CLIENT_SECRET', { infer: true });
    return Boolean(id && secret);
  }

  public getEnv(): 'sandbox' | 'live' {
    return this.config.get('PAYPAL_ENV', { infer: true });
  }

  public toPayPalAmount(depositCop: number): { value: string; currencyCode: string } {
    const currencyCode = this.config.get('PAYPAL_CURRENCY', { infer: true });
    if (currencyCode === 'COP') {
      return { value: depositCop.toFixed(2), currencyCode };
    }
    const rate = this.config.get('PAYPAL_COP_TO_USD_RATE', { infer: true });
    return { value: Math.max(depositCop / rate, 1).toFixed(2), currencyCode };
  }

  public async createOrder(input: {
    reference: string;
    depositCop: number;
    description: string;
    returnUrl: string;
    cancelUrl: string;
  }): Promise<{ orderId: string; approveUrl: string }> {
    if (!this.isConfigured()) {
      const simId = `PAYPAL-SIM-${input.reference}`;
      this.logger.log(`PayPal sandbox simulation order created: ${simId}`);
      return { orderId: simId, approveUrl: `${input.returnUrl}?paypalSimOrder=${simId}` };
    }
    const token = await this.getAccessToken();
    const res = await fetch(`${this.baseUrl()}/v2/checkout/orders`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', 'PayPal-Request-Id': input.reference },
      body: JSON.stringify(this.buildOrderPayload(input)),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) {
      throw new Error(`PayPal createOrder failed: ${String(res.status)}`);
    }
    const data = (await res.json()) as { id: string; links?: Array<{ rel?: string; href?: string }> };
    return { orderId: data.id, approveUrl: data.links?.find((l) => l.rel === 'approve')?.href ?? input.returnUrl };
  }

  public async captureOrder(orderId: string): Promise<{ completed: boolean; captureId: string }> {
    if (!this.isConfigured() && orderId.startsWith('PAYPAL-SIM-')) {
      return { completed: true, captureId: `CAP-${orderId}` };
    }
    const token = await this.getAccessToken();
    const res = await fetch(`${this.baseUrl()}/v2/checkout/orders/${encodeURIComponent(orderId)}/capture`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) {
      return { completed: false, captureId: '' };
    }
    const data = (await res.json()) as { status?: string; purchase_units?: Array<{ payments?: { captures?: Array<{ id?: string }> } }> };
    return { completed: data.status === 'COMPLETED', captureId: this.extractCaptureId(data, orderId) };
  }

  public async verifyWebhookSignature(
    headers: Record<string, string | undefined>,
    webhookEvent: Record<string, unknown>,
  ): Promise<boolean> {
    const webhookId = this.config.get('PAYPAL_WEBHOOK_ID', { infer: true });
    if (!webhookId || !this.isConfigured()) {
      return this.config.get('NODE_ENV', { infer: true }) !== 'production';
    }
    const token = await this.getAccessToken();
    const res = await fetch(`${this.baseUrl()}/v1/notifications/verify-webhook-signature`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        auth_algo: headers['paypal-auth-algo'],
        cert_url: headers['paypal-cert-url'],
        transmission_id: headers['paypal-transmission-id'],
        transmission_sig: headers['paypal-transmission-sig'],
        transmission_time: headers['paypal-transmission-time'],
        webhook_id: webhookId,
        webhook_event: webhookEvent,
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) {
      return false;
    }
    const data = (await res.json()) as { verification_status?: string };
    return data.verification_status === 'SUCCESS';
  }

  private extractCaptureId(
    data: { purchase_units?: Array<{ payments?: { captures?: Array<{ id?: string }> } }> },
    fallback: string,
  ): string {
    const captures = data.purchase_units?.[0]?.payments?.captures;
    return captures?.[0]?.id ?? fallback;
  }

  private buildOrderPayload(input: {
    reference: string;
    depositCop: number;
    description: string;
    returnUrl: string;
    cancelUrl: string;
  }): Record<string, unknown> {
    const amount = this.toPayPalAmount(input.depositCop);
    return {
      intent: 'CAPTURE',
      purchase_units: [{ reference_id: input.reference, description: input.description, amount: { currency_code: amount.currencyCode, value: amount.value } }],
      application_context: { return_url: input.returnUrl, cancel_url: input.cancelUrl, user_action: 'PAY_NOW' },
    };
  }

  private baseUrl(): string {
    return this.getEnv() === 'live' ? 'https://api-m.paypal.com' : 'https://api-m.sandbox.paypal.com';
  }

  private async getAccessToken(): Promise<string> {
    const id = this.config.get('PAYPAL_CLIENT_ID', { infer: true }) ?? '';
    const secret = this.config.get('PAYPAL_CLIENT_SECRET', { infer: true }) ?? '';
    const res = await fetch(`${this.baseUrl()}/v1/oauth2/token`, {
      method: 'POST',
      headers: { Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString('base64')}`, 'Content-Type': 'application/x-www-form-urlencoded' },
      body: 'grant_type=client_credentials',
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) {
      throw new Error(`PayPal auth failed: ${String(res.status)}`);
    }
    const data = (await res.json()) as { access_token: string };
    return data.access_token;
  }
}
