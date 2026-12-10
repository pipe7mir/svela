import { createHash, timingSafeEqual } from 'node:crypto';

import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import type { EnvConfig } from '../../config';

const WOMPI_CHECKOUT_URL = 'https://checkout.wompi.co/p/';

export interface WompiWebhookPayload {
  event?: string;
  timestamp?: number;
  data?: {
    transaction?: {
      id?: string;
      reference?: string;
      status?: string;
      amount_in_cents?: number;
      currency?: string;
    };
  };
  signature?: {
    properties?: string[];
    checksum?: string;
  };
}

@Injectable()
export class WompiGateway {
  public constructor(private readonly config: ConfigService<EnvConfig, true>) {}

  public isConfigured(): boolean {
    const pub = this.config.get('WOMPI_PUBLIC_KEY', { infer: true });
    const integrity = this.config.get('WOMPI_INTEGRITY_SECRET', { infer: true });
    return Boolean(pub && integrity);
  }

  public getEnv(): 'sandbox' | 'production' {
    return this.config.get('WOMPI_ENV', { infer: true });
  }

  public buildIntegritySignature(reference: string, amountInCents: number, currency: string): string {
    const secret = this.config.get('WOMPI_INTEGRITY_SECRET', { infer: true }) ?? 'dev-wompi-integrity';
    return createHash('sha256')
      .update(`${reference}${String(amountInCents)}${currency}${secret}`)
      .digest('hex');
  }

  public buildCheckoutParams(input: {
    reference: string;
    depositAmount: number;
    currency: string;
    redirectUrl: string;
  }): {
    publicKey: string;
    currency: string;
    amountInCents: number;
    reference: string;
    integritySignature: string;
    redirectUrl: string;
    checkoutUrl: string;
  } {
    const publicKey = this.config.get('WOMPI_PUBLIC_KEY', { infer: true }) ?? 'pub_test_pending';
    const amountInCents = input.depositAmount * 100;
    const integritySignature = this.buildIntegritySignature(input.reference, amountInCents, input.currency);
    const qs = new URLSearchParams({
      'public-key': publicKey,
      currency: input.currency,
      'amount-in-cents': String(amountInCents),
      reference: input.reference,
      'signature:integrity': integritySignature,
      'redirect-url': input.redirectUrl,
    });
    return {
      publicKey,
      currency: input.currency,
      amountInCents,
      reference: input.reference,
      integritySignature,
      redirectUrl: input.redirectUrl,
      checkoutUrl: `${WOMPI_CHECKOUT_URL}?${qs.toString()}`,
    };
  }

  public verifyWebhookChecksum(payload: WompiWebhookPayload, headerChecksum?: string): boolean {
    const secret = this.config.get('WOMPI_EVENTS_SECRET', { infer: true });
    if (!secret) {
      return this.config.get('NODE_ENV', { infer: true }) !== 'production';
    }
    const provided = headerChecksum ?? payload.signature?.checksum;
    const computed = this.computeEventChecksum(payload, secret);
    return Boolean(provided && computed && this.safeEqual(computed.toLowerCase(), provided.toLowerCase()));
  }

  private computeEventChecksum(payload: WompiWebhookPayload, secret: string): string | null {
    const props = payload.signature?.properties;
    if (!props?.length || payload.timestamp === undefined) {
      return null;
    }
    const values = props.map((path) => this.resolvePath(payload.data, path)).join('');
    return createHash('sha256').update(`${values}${String(payload.timestamp)}${secret}`).digest('hex');
  }

  private resolvePath(obj: unknown, path: string): string {
    let cur: unknown = obj;
    for (const part of path.split('.')) {
      cur = cur && typeof cur === 'object' && part in cur ? (cur as Record<string, unknown>)[part] : undefined;
    }
    return typeof cur === 'string' || typeof cur === 'number' ? String(cur) : '';
  }

  private safeEqual(a: string, b: string): boolean {
    const bufA = Buffer.from(a);
    const bufB = Buffer.from(b);
    return bufA.length === bufB.length && timingSafeEqual(bufA, bufB);
  }
}
