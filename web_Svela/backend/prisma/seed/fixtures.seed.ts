import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import {
  CreateBucketCommand,
  HeadBucketCommand,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';
import { PrismaClient } from '@prisma/client';

const FIXTURES = [
  { file: 'hero-placeholder.svg', alt: 'Ilustración placeholder de consulta [PRUEBA]' },
  { file: 'service-placeholder.svg', alt: 'Ilustración placeholder de servicio [PRUEBA]' },
] as const;

async function ensureBucket(client: S3Client, bucket: string): Promise<void> {
  try {
    await client.send(new HeadBucketCommand({ Bucket: bucket }));
  } catch {
    await client.send(new CreateBucketCommand({ Bucket: bucket }));
  }
}

export async function seedMediaFixtures(prisma: PrismaClient): Promise<void> {
  const endpoint = process.env.STORAGE_ENDPOINT;
  const accessKeyId = process.env.STORAGE_ACCESS_KEY_ID;
  const secretAccessKey = process.env.STORAGE_SECRET_ACCESS_KEY;
  if (!endpoint || !accessKeyId || !secretAccessKey || (await prisma.media.count()) > 0) {
    return;
  }

  const bucket = process.env.STORAGE_BUCKET ?? 'sandravela-media';
  const publicUrl = process.env.STORAGE_PUBLIC_URL ?? `${endpoint}/${bucket}`;
  const client = new S3Client({
    endpoint,
    region: process.env.STORAGE_REGION ?? 'us-east-1',
    forcePathStyle: true,
    credentials: { accessKeyId, secretAccessKey },
  });

  await ensureBucket(client, bucket);
  for (const fixture of FIXTURES) {
    const filePath = resolve(process.cwd(), '../scripts/local/fixtures', fixture.file);
    const body = readFileSync(filePath);
    const key = `fixtures/${fixture.file}`;
    await client.send(
      new PutObjectCommand({ Bucket: bucket, Key: key, Body: body, ContentType: 'image/svg+xml' }),
    );
    const url = `${publicUrl}/${key}`;
    await prisma.media.create({
      data: { url, width: 800, height: 600, alt: fixture.alt, variants: { original: { url, width: 800, height: 600 } } },
    });
  }
}
