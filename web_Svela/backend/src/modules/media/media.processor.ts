import { randomUUID } from 'node:crypto';

import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import sharp from 'sharp';

import type { EnvConfig } from '../../config';

export const VARIANT_WIDTHS = [480, 960, 1600] as const;
const WEBP_QUALITY = 82;

export interface ProcessedVariant {
  width: number;
  height: number;
  url: string;
}

export interface ProcessedImageResult {
  url: string;
  width: number;
  height: number;
  variants: Record<string, ProcessedVariant>;
}

@Injectable()
export class MediaProcessor {
  private readonly s3Client: S3Client | null;
  private readonly bucket: string;
  private readonly publicUrl: string;

  public constructor(configService: ConfigService<EnvConfig, true>) {
    this.bucket = configService.get('STORAGE_BUCKET', { infer: true });
    this.publicUrl = configService.get('STORAGE_PUBLIC_URL', { infer: true });
    this.s3Client = this.createS3Client(configService);
  }

  public async processAndUpload(buffer: Buffer): Promise<ProcessedImageResult> {
    const baseKey = `media/${randomUUID()}`;
    const variants: Record<string, ProcessedVariant> = {};

    for (const width of VARIANT_WIDTHS) {
      variants[String(width)] = await this.processVariant(buffer, baseKey, width);
    }

    const largestWidth = String(VARIANT_WIDTHS[VARIANT_WIDTHS.length - 1]);
    const primary = variants[largestWidth];
    return {
      url: primary?.url ?? `${this.publicUrl}/${baseKey}.webp`,
      width: primary?.width ?? 0,
      height: primary?.height ?? 0,
      variants,
    };
  }

  private createS3Client(configService: ConfigService<EnvConfig, true>): S3Client | null {
    const endpoint = configService.get('STORAGE_ENDPOINT', { infer: true });
    const accessKeyId = configService.get('STORAGE_ACCESS_KEY_ID', { infer: true });
    const secretAccessKey = configService.get('STORAGE_SECRET_ACCESS_KEY', { infer: true });
    if (!endpoint || !accessKeyId || !secretAccessKey) {
      return null;
    }
    return new S3Client({
      endpoint,
      region: configService.get('STORAGE_REGION', { infer: true }),
      credentials: { accessKeyId, secretAccessKey },
    });
  }

  private async processVariant(
    buffer: Buffer,
    baseKey: string,
    width: number,
  ): Promise<ProcessedVariant> {
    const processed = await sharp(buffer)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: WEBP_QUALITY })
      .toBuffer({ resolveWithObject: true });

    const key = `${baseKey}-${String(width)}.webp`;
    await this.uploadIfConfigured(key, processed.data);
    return {
      width: processed.info.width,
      height: processed.info.height,
      url: `${this.publicUrl}/${key}`,
    };
  }

  private async uploadIfConfigured(key: string, body: Buffer): Promise<void> {
    if (!this.s3Client) {
      return;
    }
    await this.s3Client.send(
      new PutObjectCommand({
        Bucket: this.bucket,
        Key: key,
        Body: body,
        ContentType: 'image/webp',
      }),
    );
  }
}
