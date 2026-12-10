import { BadRequestException, Injectable } from '@nestjs/common';
import { Media, Prisma } from '@prisma/client';

import { MediaProcessor } from './media.processor';
import { MediaRepository } from './media.repository';

const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/avif']);

@Injectable()
export class MediaService {
  public constructor(
    private readonly mediaProcessor: MediaProcessor,
    private readonly mediaRepository: MediaRepository,
  ) {}

  public async upload(file: Express.Multer.File | undefined, alt?: string): Promise<Media> {
    if (!file) {
      throw new BadRequestException('Image file is required');
    }
    if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
      throw new BadRequestException('Unsupported image format');
    }
    const processed = await this.mediaProcessor.processAndUpload(file.buffer);
    return this.mediaRepository.create({
      url: processed.url,
      width: processed.width,
      height: processed.height,
      alt: alt?.trim() || file.originalname,
      variants: processed.variants as unknown as Prisma.InputJsonValue,
    });
  }
}
