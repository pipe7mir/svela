import {
  Body,
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Media } from '@prisma/client';

import { MediaService } from './media.service';
import { Roles } from '../../common';

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;

@ApiTags('Admin - Media')
@ApiBearerAuth('jwt')
@Roles('ADMIN', 'EDITOR')
@Controller('admin/media')
export class MediaAdminController {
  public constructor(private readonly mediaService: MediaService) {}

  @Post()
  @UseInterceptors(
    FileInterceptor('file', {
      limits: { fileSize: MAX_FILE_SIZE_BYTES },
    }),
  )
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: { type: 'string', format: 'binary' },
        alt: { type: 'string' },
      },
      required: ['file'],
    },
  })
  @ApiOperation({ summary: 'Subir imagen (máx 5 MB) y generar variantes WebP (480, 960, 1600)' })
  public async upload(
    @UploadedFile() file: Express.Multer.File | undefined,
    @Body('alt') alt?: string,
  ): Promise<Media> {
    return this.mediaService.upload(file, alt);
  }
}
